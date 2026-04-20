"use client"

import { QRCodeSVG } from "qrcode.react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Download, Share2 } from "lucide-react"
import { useRef } from "react"
import toast from "react-hot-toast"

interface QRModalProps {
  isOpen: boolean
  onClose: () => void
  tableName: string
  qrUrl: string
}

export default function QRModal({ isOpen, onClose, tableName, qrUrl }: QRModalProps) {
  const qrRef = useRef<SVGSVGElement>(null)

  const downloadQR = () => {
    if (!qrRef.current) return

    const svg = qrRef.current
    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    const img = new Image()

    img.onload = () => {
      canvas.width = img.width * 2
      canvas.height = img.height * 2
      if (ctx) {
        ctx.fillStyle = "white"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        const pngFile = canvas.toDataURL("image/png")
        
        const downloadLink = document.createElement("a")
        downloadLink.download = `${tableName.replace(/\s+/g, "-").toLowerCase()}-qr.png`
        downloadLink.href = pngFile
        downloadLink.click()
        toast.success("QR Code downloaded!")
      }
    }

    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgData)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[80]"
          />
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-[450px] rounded-[3rem] shadow-[0_32px_64px_rgba(0,0,0,0.2)] overflow-hidden"
            >
              {/* Header */}
              <div className="p-8 pb-4 flex items-center justify-between">
                <div>
                  <p className="text-[0.65rem] font-bold tracking-[0.15em] text-[#7c839b] uppercase mb-1">
                    Table ID
                  </p>
                  <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl text-[#131b2e]">
                    {tableName}
                  </h2>
                </div>
                <button 
                  onClick={onClose}
                  className="p-3 bg-[#f8f9fa] hover:bg-black hover:text-white rounded-2xl transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {/* QR Code */}
              <div className="p-10 flex flex-col items-center justify-center">
                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-orange-500/20 to-black/5 rounded-[2.5rem] blur-xl opacity-50"></div>
                  <div className="relative p-6 bg-white rounded-[2rem] border-4 border-[#f1f3f5] shadow-[0px_8px_32px_rgba(0,0,0,0.05)]">
                    <QRCodeSVG
                      ref={qrRef}
                      value={qrUrl}
                      size={200}
                      level="H"
                      className="rounded-lg"
                    />
                  </div>
                </div>
                
                <p className="mt-8 text-[0.75rem] font-medium text-[#7c839b] text-center max-w-[280px]">
                  Guests can scan this QR code to view the menu and place orders directly.
                </p>
              </div>

              {/* Footer */}
              <div className="p-4 bg-[#f8f9fa] border-t border-[#f1f3f5] grid grid-cols-2 gap-4">
                <button
                  onClick={downloadQR}
                  className="flex items-center justify-center gap-2.5 px-6 py-4 bg-black text-white rounded-2xl text-[0.8rem] font-bold uppercase tracking-wider hover:bg-[#131b2e] transition-all active:scale-[0.98] shadow-lg shadow-black/5"
                >
                  <Download size={16} />
                  Download
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(qrUrl)
                    toast.success("Link copied!")
                  }}
                  className="flex items-center justify-center gap-2.5 px-6 py-4 bg-white text-black border border-[#f1f3f5] rounded-2xl text-[0.8rem] font-bold uppercase tracking-wider hover:border-black/20 transition-all active:scale-[0.98]"
                >
                  <Share2 size={16} />
                  Copy Link
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
