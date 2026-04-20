"use client"

import { useEffect, useState, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import apiClient from "@/services/apiClient"
import toast from "react-hot-toast"
import { Loader2, Upload, Download } from "lucide-react"

// Types & Schema
const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const

const formSchema = z.object({
  name: z.string().min(1, "Restaurant name is required"),
  logoUrl: z.string().nullable().optional(),
  gstNumber: z.string().nullable().optional(),

  addressLine1: z.string().min(1, "Address is required"),
  addressLine2: z.string().nullable().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  pincode: z.string().min(1, "Pincode is required"),
  mapLink: z.string().nullable().optional(),
  phone: z.string().min(1, "Phone is required"),

  openingTime: z.string().min(1, "Opening time is required"),
  closingTime: z.string().min(1, "Closing time is required"),
  daysOpen: z.array(z.string()).min(1, "At least one day required"),

  autoAcceptOrders: z.boolean(),
  allowSpecialInstructions: z.boolean(),
  orderingMode: z.string(),

  acceptCash: z.boolean(),
  acceptUPI: z.boolean(),
  upiId: z.string().nullable().optional(),

  gstEnabled: z.boolean(),
  gstPercentage: z.coerce.number().min(0).max(100).nullable().optional(),
  serviceCharge: z.coerce.number().min(0).nullable().optional(),
  currency: z.string(),
})

type FormValues = z.infer<typeof formSchema>

export default function RestaurantSettingsPage() {
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadingLogo, setUploadingLogo] = useState(false)
  const qrRef = useRef<HTMLImageElement>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      name: "",
      logoUrl: null,
      gstNumber: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      pincode: "",
      mapLink: "",
      phone: "",
      openingTime: "09:00",
      closingTime: "22:00",
      daysOpen: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
      autoAcceptOrders: false,
      allowSpecialInstructions: true,
      orderingMode: "TABLE",
      acceptCash: true,
      acceptUPI: false,
      upiId: "",
      gstEnabled: false,
      gstPercentage: 5,
      serviceCharge: 0,
      currency: "INR",
    }
  })

  const watchAcceptUPI = watch("acceptUPI")
  const watchGstEnabled = watch("gstEnabled")
  const watchDaysOpen = watch("daysOpen")
  const watchLogoUrl = watch("logoUrl")
  const watchName = watch("name")

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        console.log("[SettingsPage] Fetching restaurant settings...")
        const response = await apiClient.get("/restaurant/me")
        const data = response.data
        console.log("[SettingsPage] Received data:", data)
        if (data) {
          reset({
            name: data.name || "",
            logoUrl: data.logoUrl || null,
            gstNumber: data.gstNumber || "",
            addressLine1: data.addressLine1 || "",
            addressLine2: data.addressLine2 || "",
            city: data.city || "",
            state: data.state || "",
            pincode: data.pincode || "",
            mapLink: data.mapLink || "",
            phone: data.phone || "",
            openingTime: data.openingTime || "09:00",
            closingTime: data.closingTime || "22:00",
            daysOpen: data.daysOpen || ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
            autoAcceptOrders: !!data.autoAcceptOrders,
            allowSpecialInstructions: !!data.allowSpecialInstructions,
            orderingMode: data.orderingMode || "TABLE",
            acceptCash: !!data.acceptCash,
            acceptUPI: !!data.acceptUPI,
            upiId: data.upiId || "",
            gstEnabled: !!data.gstEnabled,
            gstPercentage: data.gstPercentage ?? 5,
            serviceCharge: data.serviceCharge ?? 0,
            currency: data.currency || "INR",
          })
        }
      } catch (error: any) {
        console.error("[SettingsPage] Fetch error:", error)
        console.error("[SettingsPage] Error Details:", error.response?.data || error.message)
        toast.error("Failed to load restaurant settings")
      } finally {
        setLoading(false)
      }
    }

    fetchRestaurant()
  }, [reset])

  const onSubmit = (data: FormValues) => {
    const performUpdate = async () => {
      setIsSubmitting(true)
      try {
        console.log("[SettingsPage] Updating with data:", JSON.stringify(data))
        await apiClient.put("/restaurant", data)
        toast.success("Settings updated successfully")
      } catch (error: any) {
        console.error("[SettingsPage] Update error:", error)
        console.error("[SettingsPage] Error Details:", error.response?.data || error.message)
        const message = error.response?.data?.message || "Failed to update settings"
        toast.error(message)
      } finally {
        setIsSubmitting(false)
      }
    }
    performUpdate()
  }

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingLogo(true)
    const formData = new FormData()
    formData.append("logo", file)

    try {
      const response = await apiClient.post("/upload/logo", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      })
      setValue("logoUrl", response.data.url)
      toast.success("Logo uploaded successfully")
    } catch (error) {
      toast.error("Failed to upload logo")
    } finally {
      setUploadingLogo(false)
    }
  }

  const toggleDay = (day: string) => {
    const currentDays = [...watchDaysOpen]
    if (currentDays.includes(day)) {
      setValue("daysOpen", currentDays.filter(d => d !== day), { shouldValidate: true })
    } else {
      setValue("daysOpen", [...currentDays, day], { shouldValidate: true })
    }
  }

  const downloadQR = async () => {
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=512x512&data=${encodeURIComponent(`https://plater.app/menu/${watchName || "restaurant"}`)}&format=png`
    try {
      const response = await fetch(qrUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `${(watchName || "restaurant").replace(/\s+/g, "-").toLowerCase()}-qr-code.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      toast.success("QR Code downloaded!")
    } catch (error) {
      toast.error("Failed to download QR Code")
    }
  }

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-black" />
      </div>
    )
  }

  const qrDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`https://plater.app/menu/${watchName || "restaurant"}`)}`

  return (
    <div className="mx-auto max-w-4xl p-6 pb-12">
      <div className="mb-10 text-center md:text-left">
        <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[2.5rem] tracking-tight m-0">Restaurant Settings</h1>
        <p className="font-[family-name:var(--font-manrope)] font-semibold text-[1rem] text-[#45464d] mt-1">Manage your restaurant profile and operations.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit as any)} className="space-y-10">
        {/* Profile Section */}
        <div className="bg-[#f3f4f5] p-1 rounded-3xl">
          <div className="bg-white px-6 py-6 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-6">
            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] tracking-tight">Profile</h2>

            {/* Logo + QR side by side on desktop */}
            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              {/* Logo Upload */}
              <div className="flex flex-col items-center gap-4">
                <div className="relative h-32 w-32 overflow-hidden rounded-3xl bg-[#f3f4f5] ring-4 ring-white shadow-md">
                  {watchLogoUrl ? (
                    <img src={watchLogoUrl} alt="Logo" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#7c839b]">
                      <Upload className="h-10 w-10" />
                    </div>
                  )}
                  {uploadingLogo && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm">
                      <Loader2 className="h-8 w-8 animate-spin text-white" />
                    </div>
                  )}
                </div>
                <div className="w-full">
                  <label className="block text-center text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b] mb-2">Restaurant Logo</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    disabled={uploadingLogo}
                    className="block w-full text-xs text-[#7c839b] file:mr-4 file:rounded-xl file:border-0 file:bg-black file:px-4 file:py-2 file:text-[0.7rem] file:font-bold file:uppercase file:tracking-wider file:text-white hover:file:opacity-80 transition-all cursor-pointer"
                  />
                </div>
              </div>

              {/* QR Code Section */}
              <div className="flex flex-col items-center gap-4 p-5 bg-[#f8f9fa] rounded-[2rem] border border-[#f1f3f5]">
                <div className="w-28 h-28 bg-white p-2 rounded-xl shadow-sm border border-[#f1f3f5]">
                  <img
                    ref={qrRef}
                    src={qrDataUrl}
                    alt="QR Code"
                    className="w-full h-full"
                    crossOrigin="anonymous"
                  />
                </div>
                <div className="text-center">
                  <p className="text-[0.65rem] font-bold tracking-[0.05em] text-[#7c839b] uppercase mb-2">Your Store QR</p>
                  <button
                    type="button"
                    onClick={downloadQR}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-[#e5e7eb] rounded-xl text-[0.7rem] font-bold text-[#131b2e] hover:bg-[#f3f4f5] transition-all cursor-pointer"
                  >
                    <Download size={14} />
                    Download
                  </button>
                </div>
              </div>
            </div>

            {/* Name + GST below, full width */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.name ? "#ba1a1a" : "#7c839b" }}>store</span>
                  <label htmlFor="name" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.name ? "#ba1a1a" : "#7c839b" }}>Restaurant Name *</label>
                </div>
                <input
                  id="name"
                  {...register("name")}
                  placeholder="The Gourmet Kitchen"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]"
                />
                {errors.name && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.name.message}</span>}
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">description</span>
                  <label htmlFor="gstNumber" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">GST Number</label>
                </div>
                <input
                  id="gstNumber"
                  {...register("gstNumber")}
                  placeholder="22AAAAA0000A1Z5"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Location Section */}
        <div className="bg-[#f3f4f5] p-1 rounded-3xl">
          <div className="bg-white px-6 py-6 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-6">
            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] tracking-tight">Location</h2>
            <div className="grid gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.addressLine1 ? "#ba1a1a" : "#7c839b" }}>location_on</span>
                  <label htmlFor="addressLine1" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.addressLine1 ? "#ba1a1a" : "#7c839b" }}>Address Line 1 *</label>
                </div>
                <input id="addressLine1" {...register("addressLine1")} placeholder="123 Food Street" className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                {errors.addressLine1 && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.addressLine1.message}</span>}
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">apartment</span>
                  <label htmlFor="addressLine2" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Address Line 2 (Optional)</label>
                </div>
                <input id="addressLine2" {...register("addressLine2")} placeholder="Suite 456" className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.city ? "#ba1a1a" : "#7c839b" }}>location_city</span>
                    <label htmlFor="city" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.city ? "#ba1a1a" : "#7c839b" }}>City *</label>
                  </div>
                  <input id="city" {...register("city")} className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                  {errors.city && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.city.message}</span>}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.state ? "#ba1a1a" : "#7c839b" }}>map</span>
                    <label htmlFor="state" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.state ? "#ba1a1a" : "#7c839b" }}>State *</label>
                  </div>
                  <input id="state" {...register("state")} className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                  {errors.state && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.state.message}</span>}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.pincode ? "#ba1a1a" : "#7c839b" }}>pin_drop</span>
                    <label htmlFor="pincode" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.pincode ? "#ba1a1a" : "#7c839b" }}>Pincode *</label>
                  </div>
                  <input id="pincode" {...register("pincode")} className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                  {errors.pincode && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.pincode.message}</span>}
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">near_me</span>
                    <label htmlFor="mapLink" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Google Maps Link</label>
                  </div>
                  <input id="mapLink" {...register("mapLink")} className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.phone ? "#ba1a1a" : "#7c839b" }}>phone</span>
                    <label htmlFor="phone" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.phone ? "#ba1a1a" : "#7c839b" }}>Contact Phone *</label>
                  </div>
                  <input id="phone" {...register("phone")} className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                  {errors.phone && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.phone.message}</span>}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Operating Hours Section */}
        <div className="bg-[#f3f4f5] p-1 rounded-3xl">
          <div className="bg-white px-6 py-6 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-6">
            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] tracking-tight">Operating Hours</h2>
            <div className="grid gap-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.openingTime ? "#ba1a1a" : "#7c839b" }}>schedule</span>
                    <label htmlFor="openingTime" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.openingTime ? "#ba1a1a" : "#7c839b" }}>Opening Time *</label>
                  </div>
                  <input id="openingTime" type="time" {...register("openingTime")} className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                  {errors.openingTime && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.openingTime.message}</span>}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.closingTime ? "#ba1a1a" : "#7c839b" }}>lock_clock</span>
                    <label htmlFor="closingTime" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.closingTime ? "#ba1a1a" : "#7c839b" }}>Closing Time *</label>
                  </div>
                  <input id="closingTime" type="time" {...register("closingTime")} className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                  {errors.closingTime && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.closingTime.message}</span>}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">calendar_month</span>
                  <label className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Days Open *</label>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {DAYS.map(day => {
                    const isActive = watchDaysOpen.includes(day)
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        style={{
                          background: isActive ? "linear-gradient(135deg, #000000 0%, #131b2e 100%)" : "#f3f4f5",
                          color: isActive ? "white" : "#7c839b"
                        }}
                        className="flex h-12 w-16 items-center justify-center rounded-2xl text-[0.8rem] font-bold uppercase transition-all hover:opacity-90 active:scale-95"
                      >
                        {day.substring(0, 3)}
                      </button>
                    )
                  })}
                </div>
                {errors.daysOpen && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.daysOpen.message}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Ordering Settings Section */}
        <div className="bg-[#f3f4f5] p-1 rounded-3xl">
          <div className="bg-white px-6 py-6 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-6">
            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] tracking-tight">Ordering Settings</h2>
            <div className="grid gap-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined p-3 bg-[#f3f4f5] rounded-2xl text-[#131b2e]">offline_bolt</span>
                  <div>
                    <label className="text-[0.95rem] font-bold tracking-tight">Auto-Accept Orders</label>
                    <p className="text-[0.75rem] text-[#7c839b] font-medium font-[family-name:var(--font-inter)]">Instantly accept orders upon placement.</p>
                  </div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" {...register("autoAcceptOrders")} className="peer sr-only" />
                  <div className="peer h-7 w-12 rounded-full bg-[#f3f4f5] after:absolute after:start-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-[#131b2e] peer-checked:after:translate-x-full peer-checked:after:bg-white"></div>
                </label>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined p-3 bg-[#f3f4f5] rounded-2xl text-[#131b2e]">note_alt</span>
                  <div>
                    <label className="text-[0.95rem] font-bold tracking-tight">Allow Special Instructions</label>
                    <p className="text-[0.75rem] text-[#7c839b] font-medium font-[family-name:var(--font-inter)]">Let customers add dietary notes or requests.</p>
                  </div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" {...register("allowSpecialInstructions")} className="peer sr-only" />
                  <div className="peer h-7 w-12 rounded-full bg-[#f3f4f5] after:absolute after:start-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-[#131b2e] peer-checked:after:translate-x-full peer-checked:after:bg-white"></div>
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">restaurant</span>
                  <label className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Ordering Mode</label>
                </div>
                <select
                  {...register("orderingMode")}
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none border-2 border-transparent focus:border-[#131b2e] font-[family-name:var(--font-inter)] cursor-pointer transition-[border-color] duration-200"
                >
                  <option value="TABLE">In-Store / Table Ordering</option>
                  <option value="DIRECT">Direct / Takeaway</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Payments Section */}
        <div className="bg-[#f3f4f5] p-1 rounded-3xl">
          <div className="bg-white px-6 py-6 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-6">
            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] tracking-tight">Payments</h2>
            <div className="grid gap-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined p-3 bg-[#f3f4f5] rounded-2xl text-[#131b2e]">payments</span>
                  <div>
                    <label className="text-[0.95rem] font-bold tracking-tight">Accept Cash</label>
                    <p className="text-[0.75rem] text-[#7c839b] font-medium font-[family-name:var(--font-inter)]">Pay at the counter.</p>
                  </div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" {...register("acceptCash")} className="peer sr-only" />
                  <div className="peer h-7 w-12 rounded-full bg-[#f3f4f5] after:absolute after:start-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-[#131b2e] peer-checked:after:translate-x-full peer-checked:after:bg-white"></div>
                </label>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined p-3 bg-[#f3f4f5] rounded-2xl text-[#131b2e]">qr_code_2</span>
                  <div>
                    <label className="text-[0.95rem] font-bold tracking-tight">Accept UPI</label>
                    <p className="text-[0.75rem] text-[#7c839b] font-medium font-[family-name:var(--font-inter)]">Instant digital payments.</p>
                  </div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" {...register("acceptUPI")} className="peer sr-only" />
                  <div className="peer h-7 w-12 rounded-full bg-[#f3f4f5] after:absolute after:start-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-[#131b2e] peer-checked:after:translate-x-full peer-checked:after:bg-white"></div>
                </label>
              </div>

              {watchAcceptUPI && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.upiId ? "#ba1a1a" : "#7c839b" }}>add_card</span>
                    <label htmlFor="upiId" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.upiId ? "#ba1a1a" : "#7c839b" }}>UPI ID *</label>
                  </div>
                  <input id="upiId" {...register("upiId")} placeholder="merchant@upi" className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                  {errors.upiId && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.upiId.message}</span>}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tax & Billing Section */}
        <div className="bg-[#f3f4f5] p-1 rounded-3xl">
          <div className="bg-white px-6 py-6 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-6">
            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] tracking-tight">Tax & Billing</h2>
            <div className="grid gap-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined p-3 bg-[#f3f4f5] rounded-2xl text-[#131b2e]">receipt</span>
                  <div>
                    <label className="text-[0.95rem] font-bold tracking-tight">GST Enabled</label>
                    <p className="text-[0.75rem] text-[#7c839b] font-medium font-[family-name:var(--font-inter)]">Automate tax calculations on bills.</p>
                  </div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" {...register("gstEnabled")} className="peer sr-only" />
                  <div className="peer h-7 w-12 rounded-full bg-[#f3f4f5] after:absolute after:start-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-[#131b2e] peer-checked:after:translate-x-full peer-checked:after:bg-white"></div>
                </label>
              </div>

              {watchGstEnabled && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.gstPercentage ? "#ba1a1a" : "#7c839b" }}>percent</span>
                    <label htmlFor="gstPercentage" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.gstPercentage ? "#ba1a1a" : "#7c839b" }}>GST Percentage (%) *</label>
                  </div>
                  <input id="gstPercentage" type="number" step="0.01" {...register("gstPercentage")} placeholder="5.0" className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                  {errors.gstPercentage && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.gstPercentage.message}</span>}
                </div>
              )}

              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">add_reaction</span>
                    <label htmlFor="serviceCharge" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Service Charge (%)</label>
                  </div>
                  <input id="serviceCharge" type="number" step="0.01" {...register("serviceCharge")} placeholder="0.0" className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">currency_rupee</span>
                    <label htmlFor="currency" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Currency</label>
                  </div>
                  <input id="currency" {...register("currency")} placeholder="INR" className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Save Changes — inline at the end of form */}
        <div className="flex justify-end pt-2 pb-16 md:pb-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-4 rounded-[1.25rem] font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] text-white shadow-[0px_12px_32px_rgba(19,27,46,0.18)] transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                Save Changes
                <span className="material-symbols-outlined text-[1.125rem]">check_circle</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
