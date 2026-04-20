"use client"

import { MoreVertical, QrCode, Trash2 } from "lucide-react"
import { useState, useRef, useEffect } from "react"

interface TableTileProps {
  id: string
  name: string
  orderCount: number
  onClick: () => void
  onQRClick: () => void
  onDeleteClick: () => void
}

export default function TableTile({ name, orderCount, onClick, onQRClick, onDeleteClick }: TableTileProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div 
      onClick={(e) => {
        if (!isMenuOpen) onClick()
      }}
      className="group relative aspect-square bg-white rounded-[3rem] md:rounded-[4rem] border-2 border-[#f1f3f5] p-6 md:p-10 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:border-black/10 hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] active:scale-95"
    >
      {/* Top View Table Ring */}
      <div className="absolute inset-4 md:inset-6 rounded-[2.5rem] md:rounded-[3.5rem] border-[3px] border-dashed border-[#f1f3f5] group-hover:border-black/5 transition-colors"></div>
      
      {/* Table Name */}
      <h3 className="relative z-10 font-[family-name:var(--font-manrope)] font-extrabold text-[#131b2e] text-lg md:text-3xl mb-1 md:mb-2">
        {name}
      </h3>
      
      {/* Orders Count */}
      <div className="relative z-10 flex items-center gap-1.5 px-3 py-1 md:px-4 md:py-1.5 bg-[#f8f9fa] rounded-full border border-[#f1f3f5]">
        <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${orderCount > 0 ? 'bg-orange-500 animate-pulse' : 'bg-gray-300'}`}></div>
        <span className="text-[0.65rem] md:text-[0.8rem] font-bold text-[#7c839b] uppercase tracking-wider">
          {orderCount} {orderCount === 1 ? 'Order' : 'Orders'}
        </span>
      </div>

      {/* Three Dot Menu Action */}
      <div className="absolute top-4 right-4 z-20" ref={menuRef}>
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsMenuOpen(!isMenuOpen)
          }}
          className={`p-2.5 rounded-2xl border border-[#f1f3f5] transition-all duration-200 ${
            isMenuOpen 
              ? "bg-black text-white" 
              : "bg-[#f8f9fa] text-[#7c839b] hover:bg-[#edeeef] group-hover:opacity-100 opacity-0 md:opacity-0"
          }`}
          title="Menu"
        >
          <MoreVertical size={16} />
        </button>

        {/* Dropdown Menu */}
        {isMenuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.12)] border border-[#f1f3f5] overflow-hidden py-1.5 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsMenuOpen(false)
                onQRClick()
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-[#131b2e] hover:bg-[#f8f9fa] transition-colors"
            >
              <QrCode size={16} />
              Download QR
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsMenuOpen(false)
                onDeleteClick()
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={16} />
              Delete Table
            </button>
          </div>
        )}
      </div>

      {/* Subtle Mobile Menu Indicator */}
      <div className="absolute bottom-4 right-4 md:hidden text-[#7c839b]/30">
        <MoreVertical size={14} />
      </div>
    </div>
  )
}
