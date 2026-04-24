"use client";

import React from 'react';
import { Trophy, TrendingUp, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface TopItem {
  name: string;
  orders: number;
  revenue: number;
  price: number;
  imageUrl?: string | null;
}

interface TopItemsProps {
  items: TopItem[];
  isLoading?: boolean;
}

const TopItems: React.FC<TopItemsProps> = ({ items, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1,2,3,4,5].map((i) => (
          <div key={i} className="flex items-center justify-between p-4 rounded-[1.5rem] bg-gray-50 border border-transparent animate-pulse">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gray-200" />
              <div className="space-y-2">
                <div className="h-4 w-32 bg-gray-200 rounded-md" />
                <div className="h-3 w-20 bg-gray-200 rounded-md" />
              </div>
            </div>
            <div className="h-5 w-16 bg-gray-200 rounded-md" />
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-300 py-12">
        <TrendingUp size={48} className="mb-4 opacity-10" />
        <p className="text-sm font-semibold tracking-wide uppercase opacity-40">No sales data yet</p>
      </div>
    );
  }

  return (
    <div className="overflow-y-auto h-full pr-2 custom-scrollbar">
      <div className="space-y-3">
        {items.map((item, index) => (
          <div 
            key={item.name} 
            className={`group relative flex items-center justify-between p-4 rounded-[1.5rem] transition-all border duration-300 ${
              index === 0 
                ? 'bg-[#131b2e] border-[#131b2e] shadow-2xl shadow-blue-900/10' 
                : 'bg-white border-[#f1f3f5] hover:border-black/5 hover:shadow-lg'
            }`}
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="relative flex-shrink-0 w-12 h-12 rounded-2xl overflow-hidden bg-gray-50 border border-black/5">
                {item.imageUrl ? (
                  <Image 
                    src={item.imageUrl} 
                    alt={item.name} 
                    fill 
                    className="object-cover transition-transform group-hover:scale-110" 
                  />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center text-lg font-bold ${index === 0 ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-100 text-gray-400'}`}>
                    {item.name.charAt(0)}
                  </div>
                )}
                {index === 0 && (
                   <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent pointer-events-none" />
                )}
              </div>
              
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                    <h4 className={`font-black text-sm truncate ${index === 0 ? 'text-white' : 'text-[#131b2e]'}`}>
                        {item.name}
                    </h4>
                    {index === 0 && <Trophy size={12} className="text-orange-400 fill-orange-400" />}
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                    <p className={`text-[10px] font-bold tracking-wider uppercase ${index === 0 ? 'text-white/40' : 'text-[#7c839b]'}`}>
                        {item.orders} orders
                    </p>
                    <div className={`w-1 h-1 rounded-full ${index === 0 ? 'bg-white/20' : 'bg-gray-200'}`} />
                    <p className={`text-[10px] font-bold tracking-wider uppercase ${index === 0 ? 'text-white/40' : 'text-[#7c839b]'}`}>
                        ₹{item.price}
                    </p>
                </div>
              </div>
            </div>
            
            <div className="text-right flex-shrink-0 ml-4">
              <p className={`font-black text-sm ${index === 0 ? 'text-white' : 'text-[#131b2e]'}`}>
                ₹{item.revenue.toLocaleString()}
              </p>
              {index === 0 && (
                <span className="text-[9px] font-black uppercase tracking-widest text-orange-400">
                    Bestseller
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopItems;
