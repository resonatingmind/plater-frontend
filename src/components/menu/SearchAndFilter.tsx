"use client";

import React, { useState, useRef, useEffect } from "react";

interface SearchAndFilterProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilters: Set<string>;
  toggleFilter: (filter: string) => void;
  sortBy: "default" | "price" | "name";
  setSortBy: (sort: "default" | "price" | "name") => void;
  resultsCount?: number;
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  searchQuery,
  setSearchQuery,
  activeFilters,
  toggleFilter,
  sortBy,
  setSortBy,
  resultsCount,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isFilterActive = activeFilters.size > 0 || searchQuery.length > 0;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const sortOptions = [
    { value: "default", label: "Default", icon: "restart_alt" },
    { value: "price", label: "Price: Low to High", icon: "payments" },
    { value: "name", label: "Name: A to Z", icon: "sort_by_alpha" },
  ] as const;

  return (
    <div className="px-5 md:px-10 lg:px-16 py-2.5 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="relative group flex-1">
          <span
            className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[1.125rem] text-black/40 group-focus-within:text-black transition-colors"
          >
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search menu..."
            className="w-full h-10 pl-10 pr-3 bg-[#f3f4f5] rounded-xl border-none text-[0.875rem] text-black font-[family-name:var(--font-inter)] outline-none transition-all duration-300 focus:bg-white focus:ring-1 focus:ring-black placeholder:text-[#a1a1a1]"
          />
        </div>

        {/* Right Actions: Sort + Filters */}
        <div className="flex items-center gap-2">
          {/* Sort Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className={`h-10 w-10 flex items-center justify-center rounded-xl transition-all duration-200 border ${
                sortBy !== "default"
                  ? "bg-black border-black text-white"
                  : "bg-white border-black/10 text-black hover:bg-black/5"
              }`}
            >
              <span className="material-symbols-outlined text-[1.125rem]">sort</span>
            </button>

            {isSortOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-[0px_8px_24px_rgba(0,0,0,0.12)] border border-black/5 z-[60] overflow-hidden py-1 animate-in fade-in zoom-in duration-200 origin-top-right">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setSortBy(opt.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-[0.8125rem] font-bold transition-colors ${
                      sortBy === opt.value
                        ? "bg-black text-white"
                        : "text-[#45464d] hover:bg-[#f3f4f5]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[1.125rem]">{opt.icon}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="h-6 w-[1px] bg-black/5 mx-1 hidden sm:block" />

          {/* Diet Filters */}
          <div className="flex gap-1.5">
            <IconFilterPill 
              active={activeFilters.has("veg")} 
              onClick={() => toggleFilter("veg")} 
              type="veg" 
            />
            <IconFilterPill 
              active={activeFilters.has("nonveg")} 
              onClick={() => toggleFilter("nonveg")} 
              type="nonveg" 
            />
            <IconFilterPill 
              active={activeFilters.has("bestseller")} 
              onClick={() => toggleFilter("bestseller")} 
              type="bestseller" 
            />
          </div>
        </div>
      </div>

      {isFilterActive && resultsCount !== undefined && (
        <p className="text-[0.65rem] text-[#76777d] font-bold uppercase tracking-wider ml-1">
          {resultsCount} results found
        </p>
      )}
    </div>
  );
};

interface IconFilterPillProps {
  active: boolean;
  onClick: () => void;
  type: "veg" | "nonveg" | "bestseller";
}

const FILTER_COLORS = {
  veg: { bg: "#eaf4ef", text: "#2D6A4F", dot: "#2D6A4F" },
  nonveg: { bg: "#fef0ef", text: "#C0392B", dot: "#C0392B" },
  bestseller: { bg: "#fff4ec", text: "#904d00", dot: "#904d00" },
};

const IconFilterPill: React.FC<IconFilterPillProps> = ({ active, onClick, type }) => {
  const colors = FILTER_COLORS[type];

  return (
    <button
      onClick={onClick}
      className="h-10 w-10 flex items-center justify-center rounded-xl transition-all duration-200"
      style={{
        border: active ? `1.5px solid ${colors.dot}` : "1px solid rgba(0,0,0,0.08)",
        background: active ? colors.bg : "white",
        color: active ? colors.text : "#76777d",
      }}
    >
      {type === "veg" && (
        <div
          className="w-3.5 h-3.5 rounded-[2px] border-[1.5px] flex items-center justify-center"
          style={{ borderColor: active ? colors.dot : "#76777d" }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: active ? colors.dot : "#76777d" }} />
        </div>
      )}
      {type === "nonveg" && (
        <div
          className="w-3.5 h-3.5 rounded-[2px] border-[1.5px] flex items-center justify-center"
          style={{ borderColor: active ? colors.dot : "#76777d" }}
        >
          <div
            className="w-0 h-0"
            style={{
              borderLeft: "3px solid transparent",
              borderRight: "3px solid transparent",
              borderBottom: `5px solid ${active ? colors.dot : "#76777d"}`,
            }}
          />
        </div>
      )}
      {type === "bestseller" && (
        <span
          className="material-symbols-outlined text-[1.25rem]"
          style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
        >
          star
        </span>
      )}
    </button>
  );
};
