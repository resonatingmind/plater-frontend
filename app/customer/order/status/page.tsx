'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  ChefHat, 
  Utensils, 
  Receipt, 
  CreditCard, 
  Banknote,
  Plus,
  ChevronRight,
  ShoppingBag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOrderStore, OrderStatus } from '@/store/useOrderStore';

// --- Sub-components ---

const Header = ({ tableName }: { tableName: string }) => {
  const router = useRouter();
  return (
    <header className="sticky top-0 z-50 h-16 bg-white/80 backdrop-blur-xl border-b border-[#f3f4f5]">
      <div className="w-full max-w-2xl mx-auto h-full flex items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.back()}
            className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-[#f3f4f5] transition-colors active:scale-90"
          >
            <ArrowLeft size={20} className="text-black" />
          </button>
          <div className="flex flex-col">
            <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1rem] text-black leading-tight tracking-tight">
              Order Tracking
            </h1>
            <span className="font-[family-name:var(--font-inter)] font-medium text-[0.625rem] text-[#76777d] uppercase tracking-wider">
              Plater Concierge
            </span>
          </div>
        </div>
        <div className="px-3 py-1 bg-[#f3f4f5] rounded-md">
          <span className="text-[0.625rem] font-bold text-black uppercase tracking-wider">
            {tableName}
          </span>
        </div>
      </div>
    </header>
  );
};

const StatusHero = ({ status }: { status: OrderStatus }) => {
  const getStatusContent = () => {
    switch (status) {
      case 'CREATED':
        return {
          title: "Waiting for acceptance",
          subtitle: "Restaurant will review your order",
          icon: <Receipt className="text-amber-500" size={24} />,
          progress: 25,
          bgColor: "bg-amber-50/50",
          borderColor: "border-amber-100/50",
          textColor: "text-amber-900",
          labelColor: "text-amber-600/60"
        };
      case 'ACCEPTED':
        return {
          title: "Order Accepted",
          subtitle: "Kitchen will start preparing soon",
          icon: <CheckCircle2 className="text-green-500" size={24} />,
          progress: 50,
          bgColor: "bg-green-50/50",
          borderColor: "border-green-100/50",
          textColor: "text-green-900",
          labelColor: "text-green-600/60"
        };
      case 'PREPARING':
        return {
          title: "Preparing Food",
          subtitle: "Your meal is being freshly made",
          icon: <ChefHat className="text-orange-500" size={24} />,
          progress: 75,
          bgColor: "bg-orange-50/50",
          borderColor: "border-orange-100/50",
          textColor: "text-orange-900",
          labelColor: "text-orange-600/60"
        };
      case 'READY':
        return {
          title: "Ready to Serve",
          subtitle: "Your food will arrive at your table shortly",
          icon: <Utensils className="text-blue-500" size={24} />,
          progress: 100,
          bgColor: "bg-blue-50/50",
          borderColor: "border-blue-100/50",
          textColor: "text-blue-900",
          labelColor: "text-blue-600/60"
        };
      default:
        return {
          title: "Order Placed",
          subtitle: "Processing...",
          icon: <Receipt className="text-gray-500" size={24} />,
          progress: 10,
          bgColor: "bg-gray-50/50",
          borderColor: "border-gray-100/50",
          textColor: "text-gray-900",
          labelColor: "text-gray-600/60"
        };
    }
  };

  const content = getStatusContent();

  return (
    <motion.div 
      layout
      className={`mx-5 mt-8 p-6 ${content.bgColor} rounded-md border ${content.borderColor} flex flex-col gap-6 transition-colors duration-500`}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <span className={`text-[0.625rem] font-bold ${content.labelColor} uppercase tracking-widest`}>Current Status</span>
          <span className={`text-xl font-extrabold ${content.textColor} tracking-tight`}>{content.title}</span>
          <p className="text-xs font-medium text-[#76777d] mt-1">{content.subtitle}</p>
        </div>
        <div className="w-12 h-12 bg-white rounded-md flex items-center justify-center shadow-sm border border-black/5">
          {content.icon}
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[#76777d]">
          <span>Progress</span>
          <span>{content.progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-white rounded-full overflow-hidden border border-black/5">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${content.progress}%` }}
            transition={{ duration: 1, ease: "circOut" }}
            className={`h-full ${status === 'READY' ? 'bg-green-500' : 'bg-black'}`}
          />
        </div>
      </div>
    </motion.div>
  );
};

const OrderQuickInfo = ({ id, estTime, itemCount }: { id: string, estTime: string, itemCount: number }) => (
  <div className="px-5 mt-4 grid grid-cols-2 gap-4">
    <div className="p-5 bg-[#f8f9fa] rounded-md border border-[#f3f4f5] flex flex-col gap-3">
      <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center shadow-sm text-black border border-[#f3f4f5]">
        <Clock size={16} />
      </div>
      <div className="flex flex-col">
        <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-widest">Est. Time</span>
        <span className="font-bold text-[0.9375rem] text-black tracking-tight">{estTime}</span>
      </div>
    </div>
    <div className="p-5 bg-[#f8f9fa] rounded-md border border-[#f3f4f5] flex flex-col gap-3">
      <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center shadow-sm text-black border border-[#f3f4f5]">
        <ShoppingBag size={16} />
      </div>
      <div className="flex flex-col">
        <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-widest">Order ID</span>
        <span className="font-bold text-[0.9375rem] text-black tracking-tight break-all">#{id}</span>
      </div>
    </div>
  </div>
);

const ProgressTracker = ({ status }: { status: OrderStatus }) => {
  const steps = [
    { key: 'CREATED', label: "Order received" },
    { key: 'ACCEPTED', label: "Accepted by restaurant" },
    { key: 'PREPARING', label: "Preparing" },
    { key: 'READY', label: "Ready to be served" }
  ] as const;

  const currentIdx = steps.findIndex(s => s.key === status);

  return (
    <div className="mx-5 mt-8 p-6 bg-white rounded-md border border-[#f3f4f5]">
      <h3 className="text-[0.625rem] font-black text-[#76777d] uppercase tracking-widest mb-6">Timeline</h3>
      <div className="flex flex-col gap-8 relative">
        <div className="absolute left-[11px] top-2 bottom-6 w-[1.5px] bg-[#f3f4f5]" />
        
        <motion.div 
          initial={false}
          animate={{ height: currentIdx > 0 ? `${(currentIdx / (steps.length - 1)) * 100}%` : '0%' }}
          className="absolute left-[11px] top-2 w-[1.5px] bg-black origin-top z-10"
          style={{ maxHeight: 'calc(100% - 24px)' }}
        />

        {steps.map((step, idx) => {
          const isCompleted = idx < currentIdx;
          const isActive = idx === currentIdx;
          const isFuture = idx > currentIdx;

          return (
            <div key={idx} className="flex items-start gap-4 z-20">
              <div className={`
                w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 border-[1.5px]
                transition-all duration-300
                ${isCompleted ? 'bg-black border-black text-white' : ''}
                ${isActive ? 'bg-white border-black scale-110' : ''}
                ${isFuture ? 'bg-white border-[#e5e7eb]' : ''}
              `}>
                {isCompleted ? <CheckCircle2 size={12} strokeWidth={3} /> : (isActive ? <div className="w-1.5 h-1.5 bg-black rounded-full animate-pulse" /> : null)}
              </div>
              <div className="flex flex-col">
                <p className={`
                  text-[0.8125rem] font-bold transition-colors duration-300
                  ${isActive ? 'text-black font-extrabold' : isCompleted ? 'text-[#191c1d]' : 'text-[#a1a1a1]'}
                `}>
                  {step.label}
                </p>
                {isActive && (
                  <p className="text-[0.625rem] text-orange-600 font-bold mt-0.5">Live now</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const OrderDetails = ({ items }: { items: any[] }) => (
  <div className="mt-4 px-5">
    <div className="bg-[#f8f9fa] rounded-md border border-[#f3f4f5] p-5">
      <h3 className="text-[0.625rem] font-black text-[#76777d] uppercase tracking-widest mb-4 flex items-center gap-2">
        <Receipt size={14} />
        Items ({items.length})
      </h3>
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center group">
            <div className="flex items-center gap-3">
              <span className="font-bold text-[0.8125rem] text-black shrink-0">{item.quantity}x</span>
              <p className="text-[0.8125rem] font-medium text-[#191c1d]">{item.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const PaymentInfo = ({ method }: { method: 'ONLINE' | 'CASH' }) => (
  <div className="px-5 mt-4 mb-32">
    <div className="p-5 bg-white rounded-md border border-[#f3f4f5] flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-md bg-[#f8f9fa] flex items-center justify-center shadow-sm text-black border border-[#f3f4f5]">
          {method === 'ONLINE' ? <CreditCard size={18} /> : <Banknote size={18} />}
        </div>
        <div className="flex flex-col">
          <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-widest">Payment</span>
          <span className="font-bold text-xs text-black">
            {method === 'ONLINE' ? "Paid online" : "Pay at counter"}
          </span>
        </div>
      </div>
      <div className="w-10 h-10 rounded-md bg-black/5 flex items-center justify-center text-black">
        <ChevronRight size={18} />
      </div>
    </div>
  </div>
);

const Actions = () => {
  const router = useRouter();
  return (
    <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-[#f3f4f5] z-50">
      <div className="max-w-2xl mx-auto space-y-3">
        <button
          onClick={() => router.push('/customer/menu')}
          className="w-full h-14 bg-black text-white rounded-md font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] transition-all cursor-pointer"
          style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
        >
          <Plus size={18} />
          <span>Add More Items</span>
        </button>
      </div>
    </div>
  );
};

// --- Main Page ---

export default function OrderTrackingPage() {
  const { order, updateStatus } = useOrderStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !order) {
    return (
      <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center p-6 text-center font-[family-name:var(--font-inter)]">
        <div className="w-20 h-20 bg-[#f8f9fa] rounded-md flex items-center justify-center mb-6 shadow-sm border border-[#f3f4f5]">
          <ShoppingBag size={40} className="text-[#e5e7eb]" />
        </div>
        <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-xl text-black">No active order</h2>
        <p className="text-sm font-medium text-[#76777d] mt-2">Hungry? Explore our menu and place your first order.</p>
        <button 
          onClick={() => window.location.href = '/customer/menu'}
          className="mt-8 h-12 px-8 bg-black text-white rounded-md font-bold active:scale-95 transition-transform"
        >
          Explore Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-white flex flex-col font-[family-name:var(--font-inter)] select-none">
      <Header tableName="Table 7" />
      
      <main className="flex-grow w-full max-w-2xl mx-auto overflow-y-auto pb-6">
        <StatusHero status={order.status} />
        
        <OrderQuickInfo 
          id={order.id} 
          estTime={order.estimatedTime} 
          itemCount={order.items.length} 
        />
        
        <ProgressTracker status={order.status} />
        
        <OrderDetails items={order.items} />
        
        <PaymentInfo method={order.paymentMethod} />
        
        {/* Hidden Simulation Controls for Dev Testing */}
        <div className="fixed top-20 right-4 flex flex-col gap-2 z-[60] opacity-0 hover:opacity-100 transition-opacity">
          {['CREATED', 'ACCEPTED', 'PREPARING', 'READY'].map(s => (
            <button 
              key={s} 
              onClick={() => updateStatus(s as OrderStatus)}
              className="text-[8px] p-1.5 bg-black text-white rounded-md font-bold"
            >
              {s[0]}
            </button>
          ))}
        </div>
      </main>

      <Actions />
    </div>
  );
}