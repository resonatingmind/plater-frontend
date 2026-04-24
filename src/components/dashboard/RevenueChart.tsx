"use client";

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO } from 'date-fns';

interface RevenueChartProps {
  data: { time: string; revenue: number }[];
  isLoading?: boolean;
}

const RevenueChart: React.FC<RevenueChartProps> = ({ data, isLoading = false }) => {
  const formatXAxis = (tickItem: any) => {
    try {
      const label = String(tickItem);
      if (label.includes('-')) {
        return format(parseISO(label), 'MMM dd');
      }
      return label;
    } catch (e) {
      return String(tickItem);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full h-full min-h-[400px] bg-gray-50/50 rounded-[2rem] flex flex-col items-center justify-center p-8">
        <div className="w-full h-full bg-white/50 rounded-2xl animate-pulse flex items-end justify-between p-4 gap-4">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="flex-1 bg-gray-100 rounded-t-xl" style={{ height: `${20 + Math.random() * 60}%` }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 40 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f3f5" />
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tickFormatter={formatXAxis}
            tick={{ fill: '#7c839b', fontSize: 10, fontWeight: 700 }}
            dy={15}
            minTickGap={20}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#7c839b', fontSize: 11, fontWeight: 600 }}
            tickFormatter={(val) => `₹${val}`}
          />
          <Tooltip 
            labelFormatter={formatXAxis}
            contentStyle={{ 
              borderRadius: '20px', 
              border: 'none',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
              padding: '16px'
            }}
            itemStyle={{ fontWeight: 900, color: '#131b2e', fontSize: '14px' }}
            cursor={{ stroke: '#f1f3f5', strokeWidth: 2 }}
          />
          <Area 
            type="monotone" 
            dataKey="revenue" 
            stroke="#131b2e" 
            strokeWidth={4} 
            fillOpacity={1} 
            fill="url(#colorRevenue)" 
            activeDot={{ r: 8, fill: '#131b2e', stroke: '#fff', strokeWidth: 4 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;
