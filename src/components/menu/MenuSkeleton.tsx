"use client"

import { GripVertical, ImageIcon } from "lucide-react"

export function ItemListSkeleton() {
  return (
    <div className="flex flex-col bg-[#fafafa] rounded-[2.5rem] shadow-xl border border-[#f1f3f5] overflow-hidden">
      <div className="p-6 border-b border-[#f1f3f5] bg-white flex flex-col gap-4 md:flex-row md:items-center justify-between">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-gray-100 animate-pulse rounded-lg"></div>
          <div className="h-4 w-20 bg-gray-50 animate-pulse rounded-md"></div>
        </div>
        <div className="flex gap-3">
          <div className="h-10 w-64 bg-gray-50 animate-pulse rounded-xl hidden md:block"></div>
          <div className="h-10 w-10 bg-gray-100 animate-pulse rounded-xl"></div>
        </div>
      </div>
      <div className="p-4 md:p-6 bg-[#fafafa] space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-[#f1f3f5] p-3 md:p-4 flex items-center gap-3">
            <GripVertical size={18} className="text-gray-100" />
            <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center">
              <ImageIcon size={20} className="text-gray-100" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="h-5 w-1/3 bg-gray-100 animate-pulse rounded-md"></div>
              <div className="h-3 w-1/2 bg-gray-50 animate-pulse rounded-md"></div>
              <div className="h-4 w-16 bg-gray-100 animate-pulse rounded-md"></div>
            </div>
            <div className="h-8 w-16 bg-gray-50 animate-pulse rounded-full hidden md:block"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function MenuSkeleton() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="h-10 w-32 md:w-48 bg-gray-200 animate-pulse rounded-2xl"></div>
          <div className="h-4 w-48 md:w-64 bg-gray-100 animate-pulse rounded-lg"></div>
        </div>
        <div className="h-14 w-40 bg-gray-200 animate-pulse rounded-2xl hidden sm:block"></div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-[280px] shrink-0">
          <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border border-[#f1f3f5] space-y-4">
            <div className="h-3 w-20 bg-gray-100 animate-pulse rounded-full mb-6"></div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 w-full bg-gray-50 animate-pulse rounded-xl"></div>
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-0 w-full">
          <ItemListSkeleton />
        </div>
      </div>
    </div>
  )
}
