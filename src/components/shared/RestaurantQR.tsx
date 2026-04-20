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
    <div className="flex flex-col items-center bg-white p-8 rounded-3xl border border-[#e5e7eb] shadow-sm max-w-md mx-auto">
      <div className="text-center mb-6">
        <h3 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] text-[#131b2e] mb-1">
          {data.name}
        </h3>
        <p className="text-[0.7rem] font-bold tracking-[0.05em] text-[#7c839b] uppercase">
          Your Store QR Code
        </p>
      </div>

      <div className="relative group">
        <div className="p-4 bg-white rounded-2xl border-4 border-[#f3f4f5] shadow-lg transition-transform duration-300 group-hover:scale-[1.02]">
          <QRCodeSVG
            ref={qrRef}
            value={qrUrl}
            size={200}
            level="H"
            includeMargin={true}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-4 w-full">
        <div className="text-center">
          <p className="text-[0.75rem] font-medium text-[#7c839b] break-all max-w-[250px]">
            {qrUrl}
          </p>
        </div>

        <div className="flex gap-3 w-full">
          <button
            onClick={downloadQR}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-black text-white rounded-2xl text-[0.85rem] font-bold hover:bg-[#131b2e] transition-all active:scale-[0.98]"
          >
            <Download size={18} />
            Download PNG
          </button>
          
          <button
            onClick={handleCopyLink}
            className="flex items-center justify-center w-12 h-12 bg-[#f3f4f5] text-[#131b2e] rounded-2xl hover:bg-[#e5e7eb] transition-all active:scale-[0.98]"
            title="Copy Link"
          >
            {copied ? <Check size={20} className="text-green-600" /> : <Copy size={20} />}
          </button>
        </div>
      </div>
    </div>
  )
}
