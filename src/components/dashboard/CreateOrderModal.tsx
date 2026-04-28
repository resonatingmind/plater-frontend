"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  Utensils, 
  ClipboardList, 
  CheckCircle2,
  Table as TableIcon,
  ChevronRight,
  IndianRupee,
  BadgeCheck
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '@/services/apiClient';
import { ordersService } from '@/services/orders.service';
import toast from 'react-hot-toast';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  foodType: string;
}

interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

interface Table {
  id: string;
  name: string;
}

interface CreateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CreateOrderModal: React.FC<CreateOrderModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState<1 | 2>(1); // 1: Select Items, 2: Review & Details
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<{ menuItemId: string, name: string, price: number, quantity: number }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPaid, setIsPaid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false); // For mobile cart expansion

  // Fetch Menu
  const { data: categories = [], isLoading: isMenuLoading } = useQuery<MenuCategory[]>({
    queryKey: ['menu'],
    queryFn: async () => {
      const res = await apiClient.get('/menu');
      return res.data.data;
    },
    enabled: isOpen
  });

  // Fetch Tables
  const { data: tables = [], isLoading: isTablesLoading } = useQuery<Table[]>({
    queryKey: ['tables'],
    queryFn: async () => {
      const res = await apiClient.get('/tables?page=1&limit=50');
      return res.data.data;
    },
    enabled: isOpen
  });

  const allItems = useMemo(() => {
    return categories.flatMap(cat => cat.items);
  }, [categories]);

  const filteredItems = useMemo(() => {
    let items = allItems;
    
    // Filter by category
    if (selectedCategoryId) {
      const category = categories.find(c => c.id === selectedCategoryId);
      if (category) {
        items = category.items;
      }
    }

    // Filter by search
    if (!searchQuery) return items;
    return items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allItems, searchQuery, selectedCategoryId, categories]);

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.menuItemId === item.id);
      if (existing) {
        return prev.map(i => i.menuItemId === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { menuItemId: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(i => {
        if (i.menuItemId === itemId) {
          const newQty = Math.max(0, i.quantity + delta);
          return { ...i, quantity: newQty };
        }
        return i;
      }).filter(i => i.quantity > 0);
    });
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSubmit = async () => {
    if (cartItems.length === 0) {
      toast.error('Add items to order first');
      return;
    }

    setIsSubmitting(true);
    try {
      await ordersService.createOrder({
        tableId: selectedTable,
        items: cartItems.map(i => ({ menuItemId: i.menuItemId, quantity: i.quantity })),
        isPaid
      });
      toast.success('Order created successfully');
      onSuccess();
      onClose();
      // Reset state
      setCartItems([]);
      setSelectedTable(null);
      setIsPaid(false);
      setStep(1);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create order');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className={`relative w-full max-w-4xl bg-[#f8f9fa] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${
          step === 1 ? 'h-[800px]' : 'h-auto max-w-2xl'
        } max-h-[90vh]`}
      >
        {/* Header */}
        <div className="bg-white px-8 py-6 border-b border-[#f1f3f5] flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-2xl font-black text-[#131b2e] tracking-tight">{step === 1 ? 'Select Items' : 'Order Details'}</h2>
            <p className="text-sm font-medium text-[#7c839b]">
              {step === 1 ? 'Add items to the customer order' : 'Review and set order metadata'}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-3 bg-gray-50 hover:bg-gray-100 rounded-2xl text-[#7c839b] transition-all"
          >
            <X size={20} strokeWidth={3} />
          </button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
          {step === 1 ? (
            <>
              {/* Step 1 Content: Item Selection */}
              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                <div className="relative mb-8 group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search menu items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border border-[#f1f3f5] rounded-2xl py-4 pl-12 pr-4 text-sm font-semibold outline-none focus:border-black/10 shadow-sm transition-all"
                  />
                </div>

                {/* Categories */}
                <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 custom-scrollbar scroll-smooth no-scrollbar">
                  <button
                    onClick={() => setSelectedCategoryId(null)}
                    className={`shrink-0 px-4 py-2 rounded-xl text-[0.7rem] font-black uppercase tracking-wider transition-all ${
                      selectedCategoryId === null 
                        ? 'bg-black text-white' 
                        : 'bg-white text-[#7c839b] border border-[#f1f3f5] hover:bg-gray-50'
                    }`}
                  >
                    All
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategoryId(cat.id)}
                      className={`shrink-0 px-4 py-2 rounded-xl text-[0.7rem] font-black uppercase tracking-wider transition-all ${
                        selectedCategoryId === cat.id 
                          ? 'bg-black text-white shadow-lg shadow-black/10' 
                          : 'bg-white text-[#7c839b] border border-[#f1f3f5] hover:bg-gray-50'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {isMenuLoading ? (
                    Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="bg-white rounded-2xl p-4 border border-[#f1f3f5] animate-pulse h-24" />
                    ))
                  ) : filteredItems.map(item => (
                    <div 
                      key={item.id}
                      onClick={() => addToCart(item)}
                      className="bg-white p-4 rounded-2xl border border-[#f1f3f5] hover:border-black/10 hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center shrink-0 overflow-hidden border border-gray-100">
                          {item.imageUrl ? (
                            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <Utensils size={20} className="text-gray-300" />
                          )}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#131b2e] mb-1">{item.name}</h4>
                          <span className="text-[10px] font-black uppercase tracking-wider text-black bg-gray-50 px-2 py-0.5 rounded-md">₹{item.price}</span>
                        </div>
                      </div>
                      <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-black group-hover:text-white transition-all">
                        <Plus size={16} strokeWidth={3} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cart Sidebar (Desktop) / Summary (Mobile) */}
              <div className={`w-full md:w-80 bg-white border-l border-[#f1f3f5] flex flex-col transition-all duration-300 ${isCartOpen ? 'h-[400px] md:h-full' : 'h-auto md:h-full'}`}>
                <div className="p-4 md:p-6 border-b border-[#f1f3f5]">
                  <div className="flex items-center justify-between mb-4 md:mb-4">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#7c839b] flex items-center gap-2">
                      <ClipboardList size={14} />
                      Current Selection ({cartItems.length})
                    </h3>
                    <button 
                      onClick={() => setIsCartOpen(!isCartOpen)}
                      className="md:hidden flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-lg text-gray-500 hover:text-black transition-all"
                    >
                      <span className="text-[10px] font-black uppercase tracking-wider">{isCartOpen ? 'Hide' : 'View'}</span>
                      {isCartOpen ? <Minus size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={3} />}
                    </button>
                  </div>
                  
                  <div className={`space-y-3 max-h-[180px] md:max-h-none overflow-y-auto custom-scrollbar transition-all ${isCartOpen ? 'block' : 'hidden md:block'}`}>
                    {cartItems.length === 0 ? (
                      <div className="py-4 md:py-8 text-center">
                        <p className="text-xs font-medium text-[#7c839b]">No items selected</p>
                      </div>
                    ) : cartItems.map(item => (
                      <div key={item.menuItemId} className="flex items-center justify-between bg-gray-50/50 p-3 rounded-xl border border-transparent hover:border-gray-100 transition-all">
                        <div className="flex-1 min-w-0 mr-3">
                          <p className="text-xs font-bold text-[#131b2e] truncate">{item.name}</p>
                          <p className="text-[10px] font-medium text-[#7c839b]">₹{item.price * item.quantity}</p>
                        </div>
                        <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-100">
                          <button onClick={() => updateQuantity(item.menuItemId, -1)} className="p-1 text-gray-400 hover:text-black">
                            <Minus size={12} strokeWidth={3} />
                          </button>
                          <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.menuItemId, 1)} className="p-1 text-gray-400 hover:text-black">
                            <Plus size={12} strokeWidth={3} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 md:p-6 mt-auto">
                  <div className="flex justify-between items-center mb-4 md:mb-6">
                    <span className="text-sm font-bold text-[#7c839b]">Subtotal</span>
                    <span className="text-xl font-black text-black">₹{totalAmount}</span>
                  </div>
                  <button 
                    disabled={cartItems.length === 0}
                    onClick={() => setStep(2)}
                    className="w-full bg-black text-white py-4 rounded-2xl text-[0.85rem] font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#131b2e] transition-all active:scale-[0.98] disabled:opacity-50 disabled:grayscale"
                  >
                    Set Details
                    <ChevronRight size={18} strokeWidth={3} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-white">
              <div className="mx-auto space-y-6">
                {/* Table Selection */}
                <div>
                  <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#7c839b] mb-4 flex items-center gap-2">
                    <TableIcon size={16} />
                    Select Table
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <button 
                      onClick={() => setSelectedTable(null)}
                      className={`p-4 rounded-2xl border-2 text-[0.8rem] font-bold transition-all ${
                        selectedTable === null ? 'border-black bg-black text-white shadow-xl shadow-black/10' : 'border-[#f1f3f5] bg-gray-50 text-[#7c839b] hover:border-gray-200'
                      }`}
                    >
                      Direct Order
                    </button>
                    {isTablesLoading ? (
                       Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-14 bg-gray-50 animate-pulse rounded-2xl" />)
                    ) : tables.map(table => (
                      <button 
                        key={table.id}
                        onClick={() => setSelectedTable(table.id)}
                        className={`p-4 rounded-2xl border-2 text-[0.8rem] font-bold transition-all truncate ${
                          selectedTable === table.id ? 'border-black bg-black text-white shadow-xl shadow-black/10' : 'border-[#f1f3f5] bg-gray-50 text-[#7c839b] hover:border-gray-200'
                        }`}
                      >
                        {table.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payment Status */}
                <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[2rem] border border-[#f1f3f5]">
                  <div>
                    <h4 className="text-sm font-bold text-[#131b2e] mb-1 flex items-center gap-2">
                      <IndianRupee size={16} />
                      Set as Paid
                    </h4>
                    <p className="text-[11px] font-medium text-[#7c839b]">Mark the order as already paid by cash/card</p>
                  </div>
                  <button 
                    onClick={() => setIsPaid(!isPaid)}
                    className={`relative w-14 h-8 rounded-full transition-colors ${isPaid ? 'bg-green-500' : 'bg-gray-200'}`}
                  >
                    <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${isPaid ? 'translate-x-6' : ''} flex items-center justify-center`}>
                       {isPaid && <BadgeCheck size={14} className="text-green-500" />}
                    </div>
                  </button>
                </div>

                {/* Footer Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button 
                    onClick={() => setStep(1)}
                    className="w-full sm:flex-1 bg-gray-100 text-[#131b2e] py-4 rounded-2xl text-[0.85rem] font-black uppercase tracking-wider hover:bg-gray-200 transition-all active:scale-[0.98]"
                  >
                    Back to Items
                  </button>
                  <button 
                    disabled={isSubmitting}
                    onClick={handleSubmit}
                    className="w-full sm:flex-[2] bg-green-600 text-white py-4 rounded-2xl text-[0.85rem] font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-green-700 transition-all active:scale-[0.98] shadow-xl shadow-green-600/20 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                       <div className="w-5 h-5 border-[3px] border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <CheckCircle2 size={18} strokeWidth={3} />
                        Create Order - ₹{totalAmount}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e0;
        }
      `}</style>
    </div>
  );
};
