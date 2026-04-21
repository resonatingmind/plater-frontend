"use client"

import { DAYS } from "./constants"

interface AdvancedSettingsProps {
  register: any
  errors: any
  watch: any
  setValue: any
}

export default function AdvancedSettings({ register, errors, watch, setValue }: AdvancedSettingsProps) {
  const watchAcceptUPI = watch("acceptUPI")
  const watchGstEnabled = watch("gstEnabled")
  const watchDaysOpen = watch("daysOpen")

  const toggleDay = (day: string) => {
    const currentDays = [...watchDaysOpen]
    if (currentDays.includes(day)) {
      setValue("daysOpen", currentDays.filter((d: string) => d !== day), { shouldValidate: true })
    } else {
      setValue("daysOpen", [...currentDays, day], { shouldValidate: true })
    }
  }

  return (
    <>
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
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">schedule</span>
                  <label htmlFor="openingTime" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Opening Time *</label>
                </div>
                <input 
                  id="openingTime" 
                  type="time" 
                  {...register("openingTime")} 
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" 
                />
                {errors.openingTime && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.openingTime.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">lock_clock</span>
                  <label htmlFor="closingTime" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Closing Time *</label>
                </div>
                <input 
                  id="closingTime" 
                  type="time" 
                  {...register("closingTime")} 
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent focus:border-[#131b2e]" 
                />
                <p className="text-[0.65rem] text-[#7c839b] font-medium mt-1 italic leading-tight">
                  Shop will automatically switch to "Closed" status at this time.
                </p>
                {errors.closingTime && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.closingTime.message}</span>}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">calendar_month</span>
                <label className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Days Open *</label>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {DAYS.map((day: string) => {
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

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">restaurant</span>
                <label className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Ordering Mode</label>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { id: "TABLE", label: "Table Ordering", desc: "Customers scan a QR at their table.", icon: "table_restaurant" },
                  { id: "DIRECT", label: "Direct Ordering", desc: "Digital ordering without table assignments.", icon: "person_pin_circle" }
                ].map((mode) => {
                  const isSelected = watch("orderingMode") === mode.id
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setValue("orderingMode", mode.id)}
                      className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left group ${
                        isSelected 
                          ? "border-[#131b2e] bg-[#1d273a]/[0.02] shadow-sm" 
                          : "border-transparent bg-[#f3f4f5] hover:bg-[#ebedf0]"
                      }`}
                    >
                      <div className={`p-3 rounded-xl transition-colors ${
                        isSelected ? "bg-black text-white" : "bg-white text-[#7c839b] group-hover:text-black"
                      }`}>
                        <span className="material-symbols-outlined text-[1.5rem]">{mode.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className={`text-[0.95rem] font-bold ${isSelected ? "text-[#131b2e]" : "text-[#45464d]"}`}>
                          {mode.label}
                        </h4>
                        <p className="text-[0.75rem] text-[#7c839b] font-medium leading-tight mt-0.5">
                          {mode.desc}
                        </p>
                      </div>
                      {isSelected && (
                        <span className="material-symbols-outlined text-[#131b2e] text-[1.25rem]">check_circle</span>
                      )}
                    </button>
                  )
                })}
              </div>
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
              <div className="flex flex-col gap-2 opacity-70">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem] text-[#7c839b]">currency_rupee</span>
                  <label htmlFor="currency" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#7c839b]">Currency</label>
                </div>
                <input id="currency" {...register("currency")} disabled placeholder="INR" className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border border-2 border-transparent cursor-not-allowed" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
