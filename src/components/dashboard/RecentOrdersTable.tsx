"use client";

import React from 'react';
import { format } from 'date-fns';

interface Order {
  id: string;
  orderNumber?: string | null;
  amount: number;
  status: string;
  time: string;
}

interface RecentOrdersTableProps {
  orders: Order[];
  isLoading?: boolean;
}

const statusMap: Record<string, { label: string, color: string }> = {
    'SERVED': { label: 'Served', color: 'bg-green-100 text-green-700 border-green-200' },
    'PREPARING': { label: 'Preparing', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    'ACCEPTED': { label: 'Accepted', color: 'bg-orange-100 text-orange-700 border-orange-200' },
    'NOT_ACCEPTED': { label: 'Pending', color: 'bg-gray-100 text-gray-700 border-gray-200' },
};

const RecentOrdersTable: React.FC<RecentOrdersTableProps> = ({ orders, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="w-full">
         <div className="space-y-4">
            {[1,2,3,4,5].map((i) => (
                <div key={i} className="h-16 w-full bg-gray-50 rounded-2xl animate-pulse" />
            ))}
         </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-20 text-gray-300 font-bold uppercase tracking-widest text-xs">
        No recent transaction records
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto custom-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
      <table className="w-full text-left border-separate border-spacing-y-2 table-auto min-w-[500px] sm:min-w-0">
        <thead>
          <tr>
            <th className="pb-4 px-4 font-black text-[10px] uppercase tracking-[0.2em] text-[#7c839b] hidden sm:table-cell">Order ID</th>
            <th className="pb-4 px-4 font-black text-[10px] uppercase tracking-[0.2em] text-[#7c839b] sm:hidden">ID</th>
            <th className="pb-4 px-4 font-black text-[10px] uppercase tracking-[0.2em] text-[#7c839b]">Revenue</th>
            <th className="pb-4 px-4 font-black text-[10px] uppercase tracking-[0.2em] text-[#7c839b]">Status</th>
            <th className="pb-4 px-4 font-black text-[10px] uppercase tracking-[0.2em] text-[#7c839b] text-right">Time</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const status = statusMap[order.status] || { label: order.status, color: 'bg-gray-100 text-gray-700 border-gray-200' };
            return (
              <tr key={order.id} className="group hover:translate-x-1 transition-all">
                <td className="py-5 px-4 font-black text-sm text-[#131b2e] bg-white border-y border-l border-[#f1f3f5] rounded-l-[1.25rem] whitespace-nowrap">
                    #{order.orderNumber || order.id.slice(-3)}
                </td>
                <td className="py-5 px-4 font-black text-sm text-[#131b2e] bg-white border-y border-[#f1f3f5]">
                    ₹{order.amount.toLocaleString()}
                </td>
                <td className="py-5 px-4 bg-white border-y border-[#f1f3f5]">
                  <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border ${status.color}`}>
                    {status.label}
                  </span>
                </td>
                <td className="py-5 px-4 text-right text-xs font-bold text-[#7c839b] bg-white border-y border-r border-[#f1f3f5] rounded-r-[1.25rem] whitespace-nowrap">
                  {format(new Date(order.time), 'hh:mm a')}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default RecentOrdersTable;
