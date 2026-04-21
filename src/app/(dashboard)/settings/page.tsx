"use client"

import { useEffect, useState, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import apiClient from "@/services/apiClient"
import toast from "react-hot-toast"
import { Loader2, Upload, Download } from "lucide-react"
import RestaurantQR from "@/components/shared/RestaurantQR"

import { useQuery } from '@tanstack/react-query'
import dynamic from 'next/dynamic'

const AdvancedSettings = dynamic(() => import("@/components/settings/AdvancedSettings"), { ssr: false })

const formSchema = z.object({

  // User Info
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  ownerEmail: z.string().email("Invalid email address"),
  ownerPhone: z.string().regex(/^[0-9]{10}$/, "Owner phone must be 10 digits"),

  // Restaurant Info
  name: z.string().min(1, "Restaurant name is required"),
  logoUrl: z.string().nullable().optional(),
  gstNumber: z.string().nullable().optional().or(z.literal("")),

  addressLine1: z.string().min(1, "Address is required"),
  addressLine2: z.string().nullable().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  pincode: z.string().regex(/^[0-9]{6}$/, "Pincode must be 6 digits"),
  mapLink: z.string().nullable().optional(),
  phone: z.string().regex(/^[0-9]{10}$/, "Restaurant phone must be 10 digits"),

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
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadingLogo, setUploadingLogo] = useState(false)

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
      firstName: "",
      lastName: "",
      ownerEmail: "",
      ownerPhone: "",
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

  const { isLoading: loading, data } = useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const [resResponse, userResponse] = await Promise.all([
        apiClient.get("/restaurant/me"),
        apiClient.get("/user/me")
      ])
      return { resData: resResponse.data, userData: userResponse.data }
    }
  })

  useEffect(() => {
    if (data) {
      const { resData, userData } = data
      reset({
        firstName: userData.firstName || "",
        lastName: userData.lastName || "",
        ownerEmail: userData.email || "",
        ownerPhone: userData.phone || "",
        name: resData.name || "",
        logoUrl: resData.logoUrl || null,
        gstNumber: resData.gstNumber || "",
        addressLine1: resData.addressLine1 || "",
        addressLine2: resData.addressLine2 || "",
        city: resData.city || "",
        state: resData.state || "",
        pincode: resData.pincode || "",
        mapLink: resData.mapLink || "",
        phone: resData.phone || userData.phone || "",
        openingTime: resData.openingTimeMinutes ? `${Math.floor(resData.openingTimeMinutes / 60).toString().padStart(2, '0')}:${(resData.openingTimeMinutes % 60).toString().padStart(2, '0')}` : "09:00",
        closingTime: resData.closingTimeMinutes ? `${Math.floor(resData.closingTimeMinutes / 60).toString().padStart(2, '0')}:${(resData.closingTimeMinutes % 60).toString().padStart(2, '0')}` : "22:00",
        daysOpen: resData.daysOpen || ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
        autoAcceptOrders: !!resData.autoAcceptOrders,
        allowSpecialInstructions: !!resData.allowSpecialInstructions,
        orderingMode: resData.orderingMode || "TABLE",
        acceptCash: !!resData.acceptCash,
        acceptUPI: !!resData.acceptUPI,
        upiId: resData.upiId || "",
        gstEnabled: !!resData.gstEnabled,
        gstPercentage: resData.gstPercentage ?? 5,
        serviceCharge: resData.serviceCharge ?? 0,
        currency: resData.currency || "INR",
      })
    }
  }, [data, reset])

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true)
    try {
      console.log("[SettingsPage] Starting update...")
      
      // 1. Update User Profile
      let userSucceeded = false
      try {
        const userData = {
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.ownerPhone,
        }
        await apiClient.put("/user/me", userData)
        userSucceeded = true
      } catch (err: any) {
        console.warn("[SettingsPage] User update failed:", err)
        const msg = err.response?.data?.message || "Personal information update failed"
        toast.error(msg)
      }

      // 2. Update Restaurant Profile
      let restaurantSucceeded = false
      try {
        const { firstName, lastName, ownerEmail, ownerPhone, ...restaurantData } = data
        await apiClient.put("/restaurant", restaurantData)
        restaurantSucceeded = true
      } catch (err: any) {
        console.warn("[SettingsPage] Restaurant update failed:", err)
        const msg = err.response?.data?.message || "Restaurant settings update failed"
        toast.error(msg)
      }

      // Success Notification
      if (userSucceeded && restaurantSucceeded) {
        // Update localStorage
        const storedRestaurant = localStorage.getItem("plater_restaurant")
        if (storedRestaurant) {
          const restaurant = JSON.parse(storedRestaurant)
          const { firstName, lastName, ownerEmail, ownerPhone, ...restaurantData } = data
          localStorage.setItem("plater_restaurant", JSON.stringify({ ...restaurant, ...restaurantData }))
        }

        const storedUser = localStorage.getItem("plater_user")
        if (storedUser) {
          const user = JSON.parse(storedUser)
          localStorage.setItem("plater_user", JSON.stringify({ ...user, firstName: data.firstName, lastName: data.lastName, phone: data.ownerPhone }))
        }

        toast.success("All settings updated successfully!")
      } else if (userSucceeded || restaurantSucceeded) {
        toast.success("Settings partially updated")
      }

    } catch (critical: any) {
      console.error("[SettingsPage] Critical submission error:", critical)
      toast.error("An unexpected error occurred during submission")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRemoveLogo = async () => {
    if (!watchLogoUrl) return
    
    if (!confirm("Are you sure you want to remove the logo?")) return

    setUploadingLogo(true)
    try {
      await apiClient.delete("/upload/logo")
      setValue("logoUrl", null, { shouldDirty: true, shouldValidate: true })
      toast.success("Logo removed successfully")
    } catch (error) {
      toast.error("Failed to remove logo")
    } finally {
      setUploadingLogo(false)
    }
  }

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    console.log("[SettingsPage] File selected:", file.name, file.size)
    setUploadingLogo(true)
    const formData = new FormData()
    formData.append("logo", file)

    try {
      const response = await apiClient.post("/upload/logo", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      })
      console.log("[SettingsPage] Upload success. URL:", response.data.url)
      setValue("logoUrl", response.data.url, { shouldDirty: true, shouldValidate: true })
      toast.success("Logo uploaded successfully")
    } catch (error: any) {
      console.error("[SettingsPage] Logo upload failed:", error.response?.data || error)
      toast.error(error.response?.data?.message || "Failed to upload logo")
    } finally {
      setUploadingLogo(false)
    }
  }


  const onError = (errors: any) => {
    const firstError = Object.values(errors)[0] as any
    if (firstError?.message) {
      toast.error(firstError.message)
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl p-6 pb-12 animate-pulse">
        <div className="h-10 w-64 bg-gray-200 rounded-lg mb-2"></div>
        <div className="h-4 w-48 bg-gray-200 rounded-lg mb-10"></div>
        
        <div className="bg-[#f3f4f5] p-1 rounded-3xl mb-10">
          <div className="bg-white px-8 py-8 rounded-[calc(1.5rem_-_4px)] h-64"></div>
        </div>
        
        <div className="bg-[#f3f4f5] p-1 rounded-3xl">
          <div className="bg-white px-8 py-8 rounded-[calc(1.5rem_-_4px)] h-96"></div>
        </div>
      </div>
    )
  }


  return (
    <div className="mx-auto max-w-4xl p-6 pb-12">
      <div className="mb-10 text-center md:text-left">
        <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[2.5rem] tracking-tight m-0">Restaurant Settings</h1>
        <p className="font-[family-name:var(--font-manrope)] font-semibold text-[1rem] text-[#45464d] mt-1">Manage your restaurant profile and operations.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit as any, onError as any)} className="space-y-10">
        {/* Personal Information Section */}
        <div className="bg-[#f3f4f5] p-1 rounded-3xl">
          <div className="bg-white px-8 py-8 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.5rem] tracking-tight">Personal Information</h2>
              <span className="px-3 py-1 bg-[#f3f4f5] text-[#131b2e] text-[0.65rem] font-bold uppercase tracking-wider rounded-lg">Owner Account</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.firstName ? "#ba1a1a" : "#7c839b" }}>badge</span>
                  <label htmlFor="firstName" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.firstName ? "#ba1a1a" : "#7c839b" }}>First Name *</label>
                </div>
                <input
                  id="firstName"
                  {...register("firstName")}
                  placeholder="John"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3.5 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]"
                />
                {errors.firstName && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.firstName.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.lastName ? "#ba1a1a" : "#7c839b" }}>badge</span>
                  <label htmlFor="lastName" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.lastName ? "#ba1a1a" : "#7c839b" }}>Last Name *</label>
                </div>
                <input
                  id="lastName"
                  {...register("lastName")}
                  placeholder="Doe"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3.5 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]"
                />
                {errors.lastName && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.lastName.message}</span>}
              </div>

              <div className="flex flex-col gap-2 opacity-70">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">mail</span>
                  <label htmlFor="ownerEmail" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Email Address</label>
                </div>
                <input
                  id="ownerEmail"
                  {...register("ownerEmail")}
                  disabled
                  placeholder="john@example.com"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3.5 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent cursor-not-allowed"
                />
                <p className="text-[0.65rem] text-[#7c839b] font-medium mt-1 italic">Email cannot be changed.</p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.ownerPhone ? "#ba1a1a" : "#7c839b" }}>phone</span>
                  <label htmlFor="ownerPhone" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.ownerPhone ? "#ba1a1a" : "#7c839b" }}>Phone Number *</label>
                </div>
                <input
                  id="ownerPhone"
                  {...register("ownerPhone")}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3.5 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]"
                />
                {errors.ownerPhone && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.ownerPhone.message}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Section */}
        <div className="bg-[#f3f4f5] p-1 rounded-3xl">
          <div className="bg-white px-8 py-8 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.5rem] tracking-tight">Profile</h2>
              <span className="px-3 py-1 bg-[#f3f4f5] text-[#131b2e] text-[0.65rem] font-bold uppercase tracking-wider rounded-lg">Restaurant Identity</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Logo, Name, GST */}
              <div className="lg:col-span-7 flex flex-col gap-8">
                {/* Logo Upload Section */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-[#f8f9fa] p-6 rounded-3xl border border-[#f1f3f5]">
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm ring-4 ring-white">
                    {watchLogoUrl ? (
                      <img src={watchLogoUrl} alt="Logo" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#7c839b] bg-[#f3f4f5]">
                        <Upload className="h-8 w-8" />
                      </div>
                    )}
                    {uploadingLogo && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm">
                        <Loader2 className="h-6 w-6 animate-spin text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col justify-center gap-3 w-full">
                    <div>
                      <h3 className="text-[0.95rem] font-bold text-[#131b2e] mb-1">Restaurant Logo</h3>
                      <p className="text-[0.7rem] text-[#7c839b] font-medium leading-relaxed">
                        This logo will appear on your digital menu and physical receipts.
                      </p>
                    </div>
                    <div className="relative">
                      <input
                        id="logo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        disabled={uploadingLogo}
                        className="hidden"
                      />
                      <div className="flex flex-row gap-3 w-full sm:w-auto">
                        <label 
                          htmlFor="logo-upload"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 bg-black text-white rounded-2xl text-[0.7rem] font-bold uppercase tracking-wider hover:bg-[#131b2e] transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                        >
                          <Upload size={14} />
                          Update
                        </label>

                        {watchLogoUrl && (
                          <button
                            type="button"
                            onClick={handleRemoveLogo}
                            disabled={uploadingLogo}
                            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-[#ba1a1a] border border-[#ba1a1a]/20 rounded-2xl text-[0.7rem] font-bold uppercase tracking-wider hover:bg-red-50 transition-all active:scale-95 disabled:opacity-50"
                          >
                            <span className="material-symbols-outlined text-[1rem]">delete</span>
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Name & GST Inputs */}
                <div className="grid gap-6">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.name ? "#ba1a1a" : "#7c839b" }}>store</span>
                      <label htmlFor="name" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.name ? "#ba1a1a" : "#7c839b" }}>Restaurant Name *</label>
                    </div>
                    <input
                      id="name"
                      {...register("name")}
                      placeholder="The Gourmet Kitchen"
                      className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3.5 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]"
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
                      className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3.5 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: QR Code */}
              <div className="lg:col-span-5 h-full">
                <RestaurantQR />
              </div>
            </div>
          </div>
        </div>

        <AdvancedSettings 
          register={register}
          errors={errors}
          watch={watch}
          setValue={setValue}
        />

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
