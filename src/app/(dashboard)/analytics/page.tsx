"use client";

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '@/services/analytics.service';
import AnalyticsSkeleton from '@/components/dashboard/AnalyticsSkeleton';
import RevenueChart from '@/components/dashboard/RevenueChart';
import TopItems from '@/components/dashboard/TopItems';
import RecentOrdersTable from '@/components/dashboard/RecentOrdersTable';
import { 
  TrendingUp, 
  ShoppingBag, 
  CreditCard, 
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  ChevronDown,
  LayoutDashboard,
  Timer
} from 'lucide-react';

type Range = 'today' | '7days' | '30days';

const KPICard = ({ 
    title, 
    value, 
    change, 
    icon: Icon, 
    suffix = "", 
    prefix = "",
    color = "blue",
    isLoading = false
}: { 
    title: string; 
    value?: number; 
    change?: number; 
    icon: any; 
    suffix?: string;
    prefix?: string;
    color?: string;
    isLoading?: boolean;
}) => {
    const isPositive = (change || 0) >= 0;
    
    return (
        <div className="bg-white border border-[#f1f3f5] rounded-[2.5rem] p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group">
            <div className="flex items-center justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500 ${
                    color === 'blue' ? 'bg-blue-50 text-blue-600' : 
                    color === 'orange' ? 'bg-orange-50 text-orange-600' : 
                    'bg-green-50 text-green-600'
                }`}>
                    <Icon size={28} strokeWidth={2.5} />
                </div>
                {isLoading ? (
                    <div className="h-8 w-16 bg-gray-100 rounded-xl animate-pulse" />
                ) : (
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-black tracking-tight ${
                        isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                    }`}>
                        {isPositive ? <ArrowUpRight size={14} strokeWidth={3} /> : <ArrowDownRight size={14} strokeWidth={3} />}
                        <span>{Math.abs(change || 0)}%</span>
                    </div>
                )}
            </div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#7c839b] mb-2">{title}</h3>
            <div className="flex items-baseline gap-1">
                {isLoading ? (
                    <div className="h-9 w-32 bg-gray-100 rounded-xl animate-pulse mt-1" />
                ) : (
                    <span className="text-3xl font-[family-name:var(--font-manrope)] font-black text-[#131b2e] tracking-tight">
                        {prefix}{value?.toLocaleString()}{suffix}
                    </span>
                )}
            </div>
        </div>
    );
};

export default function AnalyticsPage() {
  const [range, setRange] = useState<Range>('7days');
  
  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ['analytics', range],
    queryFn: () => analyticsService.getAnalytics(range),
    staleTime: 5 * 60 * 1000,
  });

  // Only show error page if we have no data at all
  if (error && !data) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 bg-white rounded-[2.5rem] border border-[#f1f3f5] shadow-xl m-4">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
            <LayoutDashboard size={40} />
        </div>
        <h2 className="text-2xl font-black text-[#131b2e] mb-2">Service Temporarily Unavailable</h2>
        <p className="text-[#7c839b] max-w-sm font-medium">We could not retrieve your restaurant analytics. Please refresh the page or try again in a moment.</p>
    </div>
  );

  const kpis = data?.kpis;
  const showSkeleton = isLoading || (isFetching && !data);

  return (
    <div className="w-full space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-[family-name:var(--font-manrope)] font-black text-3xl md:text-4xl text-[#131b2e] tracking-tight truncate">
              Performance
            </h1>
            <div className={`h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)] ${isFetching ? 'animate-bounce' : 'animate-pulse'}`} />
          </div>
          <p className="text-sm font-medium text-[#7c839b] truncate">
            {isFetching ? 'Synchronizing latest performance data...' : 'Precision data insights for your restaurant\'s growth.'}
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1.5 bg-white border border-[#f1f3f5] rounded-[1.5rem] shadow-xl shrink-0 w-full md:w-auto">
          {(['today', '7days', '30days'] as Range[]).map((r) => (
            <button 
              key={r}
              disabled={isFetching}
              onClick={() => setRange(r)}
              className={`flex-1 md:flex-none px-5 py-3 rounded-2xl text-[0.75rem] font-black uppercase tracking-wider transition-all duration-300 disabled:opacity-50 ${
                range === r 
                  ? 'bg-black text-white shadow-lg shadow-black/20' 
                  : 'text-[#7c839b] hover:text-black hover:bg-gray-50'
              }`}
            >
              {r === 'today' ? 'Today' : r === '7days' ? '1 Week' : '1 Month'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <KPICard 
            title="Total Revenue" 
            value={kpis?.totalRevenue.value} 
            change={kpis?.totalRevenue.change} 
            icon={CreditCard} 
            prefix="₹"
            color="green"
            isLoading={showSkeleton}
        />
        <KPICard 
            title="Total Orders" 
            value={kpis?.totalOrders.value} 
            change={kpis?.totalOrders.change} 
            icon={ShoppingBag} 
            color="orange"
            isLoading={showSkeleton}
        />
        <KPICard 
            title="Avg. Ticket Size" 
            value={kpis?.averageOrderValue.value !== undefined ? Math.round(kpis.averageOrderValue.value) : undefined} 
            change={kpis?.averageOrderValue.change} 
            icon={TrendingUp} 
            prefix="₹"
            color="blue"
            isLoading={showSkeleton}
        />
      </div>

      {/* Main Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Revenue Chart */}
        <div className="lg:col-span-8 bg-white border border-[#f1f3f5] rounded-[2.5rem] p-8 shadow-xl overflow-hidden flex flex-col h-[500px]">
          <div className="flex items-center justify-between mb-8 px-2">
            <div>
              <h3 className="text-xl font-black text-[#131b2e] tracking-tight">Revenue Stream</h3>
              <div className="flex items-center gap-2 mt-1">
                <Timer size={14} className="text-[#7c839b]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#7c839b]">Real-time synchronization</span>
              </div>
            </div>
            <div className="px-4 py-2 bg-gray-50 rounded-xl">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#131b2e]">Gross Amount</span>
            </div>
          </div>
          <div className="w-full flex-1">
            <RevenueChart data={data?.revenueChart || []} isLoading={showSkeleton} />
          </div>
        </div>

        {/* Right: Best Sellers */}
        <div className="lg:col-span-4 bg-white border border-[#f1f3f5] rounded-[2.5rem] p-8 shadow-xl flex flex-col h-[500px]">
          <div className="mb-8 px-2 flex items-center justify-between">
            <h3 className="text-xl font-black text-[#131b2e] tracking-tight">Best Sellers</h3>
            <span className="bg-orange-50 text-orange-600 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Top Sales</span>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
             <TopItems items={data?.topItems || []} isLoading={showSkeleton} />
          </div>
        </div>
      </div>

      {/* Recent Orders Bottom Table */}
      <div className="bg-[#fafafa] border border-[#f1f3f5] rounded-[2.5rem] p-5 md:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-8 px-2">
          <div>
            <h3 className="text-xl font-black text-[#131b2e] tracking-tight">Recent Activity</h3>
            <p className="text-xs font-semibold text-[#7c839b] mt-1 italic opacity-80">Showing last 10 transactions</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-3 rounded-xl border border-black/5 hover:border-black/20 hover:bg-white text-[10px] font-black uppercase tracking-[0.2em] transition-all group">
            Audit Ledger
            <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
        <RecentOrdersTable orders={data?.recentOrders || []} isLoading={showSkeleton} />
      </div>

      <div className="pb-12" />
    </div>
  );
}
