"use client"

import { useState, useEffect } from "react"
import { Plus } from "lucide-react"
import TableTile from "@/components/tables/TableTile"
import OrdersPanel from "@/components/tables/OrdersPanel"
import QRModal from "@/components/tables/QRModal"
import AddTableModal from "@/components/tables/AddTableModal"
import DeleteTableModal from "@/components/tables/DeleteTableModal"
import DisabledStateOverlay from "@/components/tables/DisabledStateOverlay"
import toast from "react-hot-toast"
import apiClient from "@/services/apiClient"

interface Table {
  id: string
  name: string
  code: string
  _count?: {
    orders: number
  }
}

// Updated Mock orders
const MOCK_ORDERS = [
  { 
    id: "782", 
    orderNumber: "782",
    status: "preparing" as const, 
    amount: 450, 
    time: "12m ago",
    paymentStatus: "Not Paid" as const,
    items: [
      { name: "Butter Chicken", quantity: 1 },
      { name: "Garlic Naan", quantity: 2 }
    ]
  },
  { 
    id: "785", 
    orderNumber: "785",
    status: "pending" as const, 
    amount: 120, 
    time: "5m ago",
    paymentStatus: "Paid" as const,
    items: [
      { name: "Mango Lassi", quantity: 2 }
    ]
  },
]

export default function TablesPage() {
  const [tables, setTables] = useState<Table[]>([])
  const [loading, setLoading] = useState(true)
  const [isEnabled, setIsEnabled] = useState(true)
  const [resPublicId, setResPublicId] = useState<string>("")
  
  const fetchTables = async () => {
    try {
      const res = await apiClient.get('/tables')
      setTables(res.data)
    } catch (error: any) {
      toast.error("Failed to load tables")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const storedRestaurant = localStorage.getItem("plater_restaurant")
    if (storedRestaurant) {
      try {
        const restaurant = JSON.parse(storedRestaurant)
        setIsEnabled(restaurant.orderingMode !== 'DIRECT')
        setResPublicId(restaurant.publicId)
      } catch (e) {
        setIsEnabled(true)
      }
    }
    
    fetchTables()

    const checkStatus = () => {
      const stored = localStorage.getItem("plater_restaurant")
      if (stored) {
        const r = JSON.parse(stored)
        setIsEnabled(r.orderingMode !== 'DIRECT')
      }
    }
    
    window.addEventListener('storage', checkStatus)
    return () => window.removeEventListener('storage', checkStatus)
  }, [])

  // Modal/Panel states
  const [selectedTable, setSelectedTable] = useState<Table | null>(null)
  const [isOrdersOpen, setIsOrdersOpen] = useState(false)
  const [isQROpen, setIsQROpen] = useState(false)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isActionLoading, setIsActionLoading] = useState(false)

  // Handlers
  const handleAddTable = async (name: string) => {
    if (!isEnabled) return
    setIsActionLoading(true)
    try {
      const res = await apiClient.post('/tables', { name })
      setTables([...tables, res.data])
      toast.success(`${res.data.name} created!`)
      setIsAddOpen(false)
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create table")
    } finally {
      setIsActionLoading(false)
    }
  }

  const handleDeleteTable = async () => {
    if (!selectedTable) return
    setIsActionLoading(true)
    try {
      await apiClient.delete(`/tables/${selectedTable.id}`)
      setTables(tables.filter(t => t.id !== selectedTable.id))
      toast.success(`${selectedTable.name} removed`)
      setIsDeleteOpen(false)
      setSelectedTable(null)
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Cannot delete table")
    } finally {
      setIsActionLoading(false)
    }
  }

  const openOrders = (table: Table) => {
    if (!isEnabled) return
    setSelectedTable(table)
    setIsOrdersOpen(true)
  }

  const openQR = (table: Table) => {
    if (!isEnabled) return
    setSelectedTable(table)
    setIsQROpen(true)
  }

  const openDelete = (table: Table) => {
    if (!isEnabled) return
    setSelectedTable(table)
    setIsDeleteOpen(true)
  }

  const nextTableNumber = tables.length + 1
  const appBaseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://plater.in'

  return (
    <div className={`relative min-h-[calc(100vh-160px)] pb-24 ${!isEnabled ? 'max-h-[calc(100vh-160px)] overflow-hidden' : ''}`}>
      <div className={`${!isEnabled ? 'blur-xl pointer-events-none' : ''} transition-all duration-700 ease-in-out`}>
        {/* Header Section */}
        <div className="flex items-center justify-between gap-6 mb-12">
          <div className="flex-1 min-w-0">
            <h1 className="font-[family-name:var(--font-manrope)] font-black text-3xl md:text-4xl text-[#131b2e] tracking-tight mb-2 truncate">
              Tables
            </h1>
            <p className="text-sm font-medium text-[#7c839b] truncate">
              Manage your table QR codes and active orders.
            </p>
          </div>
          
          <button
            onClick={() => setIsAddOpen(true)}
            disabled={loading}
            className="shrink-0 flex items-center gap-2.5 px-6 py-4 bg-black text-white rounded-2xl text-[0.85rem] font-black uppercase tracking-wider hover:bg-[#131b2e] transition-all active:scale-[0.98] shadow-xl shadow-black/10 disabled:opacity-50"
          >
            <Plus size={18} strokeWidth={3} />
            <span className="hidden sm:inline">Add Table</span>
            <span className="sm:hidden">Table</span>
          </button>
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {tables.map((table) => (
            <TableTile
              key={table.id}
              id={table.id}
              name={table.name}
              orderCount={table._count?.orders || 0}
              onClick={() => openOrders(table)}
              onQRClick={() => openQR(table)}
              onDeleteClick={() => openDelete(table)}
            />
          ))}
          
          {/* Placeholder for Add */}
          <button
            onClick={() => setIsAddOpen(true)}
            className="aspect-square bg-dashed border-2 border-dashed border-[#f1f3f5] rounded-[3rem] md:rounded-[4rem] flex flex-col items-center justify-center gap-3 text-[#7c839b] hover:border-black/20 hover:text-black transition-all group"
          >
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#f8f9fa] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus size={32} className="md:w-10 md:h-10" />
            </div>
            <span className="text-[0.7rem] md:text-[0.8rem] font-bold uppercase tracking-widest">New</span>
          </button>
        </div>
      </div>

      {/* Overlays/Modals */}
      {!isEnabled && <DisabledStateOverlay />}

      <OrdersPanel
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        tableName={selectedTable?.name || ""}
        orders={selectedTable?._count?.orders ? MOCK_ORDERS.slice(0, selectedTable._count.orders) : []}
      />

      <QRModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
        tableName={selectedTable?.name || ""}
        qrUrl={selectedTable ? `${appBaseUrl}/r/${resPublicId}/t/${selectedTable.code}` : ""}
      />

      <AddTableModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleAddTable}
        defaultName={`Table ${nextTableNumber}`}
        isLoading={isActionLoading}
      />

      <DeleteTableModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteTable}
        tableName={selectedTable?.name || ""}
        isLoading={isActionLoading}
      />
    </div>
  )
}
