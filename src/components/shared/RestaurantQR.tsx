"use client"

import { useEffect, useState, useRef } from "react"
import { QRCodeSVG } from "qrcode.react"
import { Download, Copy, Check, Loader2, AlertCircle } from "lucide-react"
import apiClient from "@/services/apiClient"
import toast from "react-hot-toast"

interface RestaurantData {
  name: string
  publicId: string
}

export default function RestaurantQR() {
  const [data, setData] = useState<RestaurantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const qrRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        setLoading(true)
        const response = await apiClient.get("/restaurant/me")
        setData(response.data)
        setError(null)
      } catch (err: any) {
        console.error("Error fetching restaurant data for QR:", err)
        setError("Failed to load restaurant information")
      } finally {
        setLoading(false)
      }
    }

    fetchRestaurantData()
  }, [])

  const getQRUrl = () => {
    if (!data?.publicId) return ""
    const baseUrl = typeof window !== "undefined" ? window.location.origin : ""
    return `${baseUrl}/r/${data.publicId}`
  }

  const handleCopyLink = () => {
    const url = getQRUrl()
    if (!url) return

    navigator.clipboard.writeText(url)
    setCopied(true)
    toast.success("Link copied to clipboard!")
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadQR = () => {
    if (!qrRef.current) return

    const svg = qrRef.current
    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    const img = new Image()

    img.onload = () => {
      canvas.width = img.width * 2 // Higher resolution
      canvas.height = img.height * 2
      if (ctx) {
        ctx.fillStyle = "white"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        const pngFile = canvas.toDataURL("image/png")
        
        const downloadLink = document.createElement("a")
        downloadLink.download = `${data?.name.replace(/\s+/g, "-").toLowerCase()}-qr-code.png`
        downloadLink.href = pngFile
        downloadLink.click()
        toast.success("QR Code downloaded!")
      }
    }

    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgData)
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-[#f1f3f5] min-h-[300px]">
        <Loader2 className="h-8 w-8 animate-spin text-[#131b2e] mb-4" />
        <p className="text-sm text-[#7c839b] font-medium">Generating your QR code...</p>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-[#f1f3f5] min-h-[300px]">
        <AlertCircle className="h-8 w-8 text-red-500 mb-4" />
        <p className="text-sm text-red-500 font-medium">{error || "Something went wrong"}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#131b2e] underline"
        >
          Try Again
        </button>
      </div>
    )
  }

  const qrUrl = getQRUrl()

  return (
    <div className="flex flex-col items-center justify-center h-full bg-[#f8f9fa] p-8 rounded-3xl border border-[#f1f3f5] transition-all">
      <div className="text-center mb-6">
        <p className="text-[0.65rem] font-bold tracking-[0.15em] text-[#7c839b] uppercase mb-2">
          Restaurant Digital ID
        </p>
        <h3 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.15rem] text-[#131b2e]">
          Scan to View Menu
        </h3>
      </div>

      <div className="relative group mb-8">
        <div className="absolute -inset-1 bg-gradient-to-r from-black to-[#131b2e] rounded-[2rem] opacity-5 blur transition duration-1000 group-hover:opacity-10"></div>
        <div className="relative p-5 bg-white rounded-[1.75rem] border-4 border-white shadow-[0px_8px_24px_rgba(0,0,0,0.06)] transition-transform duration-500 group-hover:scale-[1.02]">
          <QRCodeSVG
            ref={qrRef}
            value={qrUrl}
            size={180}
            level="H"
            includeMargin={false}
            className="rounded-lg"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-[280px]">
        <div className="bg-white px-4 py-2.5 rounded-xl border border-[#f1f3f5] flex items-center justify-between gap-3 group/url transition-colors hover:border-black/10">
          <p className="text-[0.7rem] font-medium text-[#7c839b] truncate">
            {qrUrl.replace(/^https?:\/\//, "")}
          </p>
          <button
            type="button"
            onClick={handleCopyLink}
            className="shrink-0 text-[#131b2e] hover:opacity-70 transition-opacity"
            title="Copy Link"
          >
            {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
          </button>
        </div>

        <button
          type="button"
          onClick={downloadQR}
          className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-black text-white rounded-2xl text-[0.8rem] font-bold uppercase tracking-wider hover:bg-[#131b2e] transition-all active:scale-[0.98] shadow-lg shadow-black/5"
        >
          <Download size={16} />
          Download QR
        </button>
      </div>
    </div>
  )
}
