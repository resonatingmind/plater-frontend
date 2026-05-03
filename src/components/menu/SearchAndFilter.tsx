"use client";

import React, { useState, useRef, useEffect } from "react";

interface SearchAndFilterProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilters: Set<string>;
  toggleFilter: (filter: string) => void;
  clearFilters: () => void;
  sortBy: "default" | "price" | "name";
  setSortBy: (sort: "default" | "price" | "name") => void;
  resultsCount?: number;
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  searchQuery,
  setSearchQuery,
  activeFilters,
  toggleFilter,
  clearFilters,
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
        <div className="flex items-center gap-1.5 md:gap-2">
          {/* Sort Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsSortOpen(!isSortOpen);
              }}
              className={`h-10 px-3 flex items-center gap-2 rounded-xl transition-all duration-200 border ${
                sortBy !== "default"
                  ? "bg-[var(--primary)] border-[var(--primary)] text-white shadow-md"
                  : "bg-white border-[var(--outline-ghost)] text-[var(--on-surface)] hover:bg-[var(--surface-low)]"
              }`}
            >
              <span className="material-symbols-outlined text-[1.125rem]">sort</span>
              <span className="text-[0.7rem] font-bold uppercase tracking-wider hidden sm:block">Sort</span>
            </button>

            {isSortOpen && (
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-[0px_12px_48px_rgba(0,0,0,0.15)] border border-[var(--outline-ghost)] z-[100] overflow-hidden animate-in fade-in zoom-in duration-200 origin-top-right">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSortBy(opt.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-[0.8125rem] font-bold transition-colors ${
                      sortBy === opt.value
                        ? "bg-[var(--primary)] text-white"
                        : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-low)]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[1.125rem]">{opt.icon}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="h-6 w-[1px] bg-[var(--outline-ghost)] mx-0.5" />

          {/* Diet Filters */}
          <div className="flex gap-1.5">
            <IconFilterPill 
              active={activeFilters.has("veg")} 
              onClick={(e) => { e.stopPropagation(); toggleFilter("veg"); }} 
              type="veg" 
            />
            <IconFilterPill 
              active={activeFilters.has("nonveg")} 
              onClick={(e) => { e.stopPropagation(); toggleFilter("nonveg"); }} 
              type="nonveg" 
            />
            <IconFilterPill 
              active={activeFilters.has("bestseller")} 
              onClick={(e) => { e.stopPropagation(); toggleFilter("bestseller"); }} 
              type="bestseller" 
            />
          </div>
        </div>
      </div>

      {/* {isFilterActive && resultsCount !== undefined && (
        <div className="flex items-center justify-between ml-1">
          <p className="text-[0.65rem] text-[var(--on-surface-muted)] font-bold uppercase tracking-wider">
            {resultsCount} results found
          </p>
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              clearFilters();
            }}
            className="text-[0.65rem] text-[var(--accent)] font-bold uppercase tracking-wider hover:underline"
          >
            Clear All
          </button>
        </div>
      )} */}
    </div>
  );
};

interface IconFilterPillProps {
  active: boolean;
  onClick: (e: React.MouseEvent) => void;
  type: "veg" | "nonveg" | "bestseller";
}

const FILTER_COLORS = {
  veg: { bg: "#eaf4ef", text: "#2D6A4F", dot: "#2D6A4F" },
  nonveg: { bg: "#fef0ef", text: "#C0392B", dot: "#C0392B" },
  bestseller: { bg: "var(--accent-container)", text: "var(--on-secondary-container)", dot: "var(--accent)" },
};

const IconFilterPill: React.FC<IconFilterPillProps> = ({ active, onClick, type }) => {
  const colors = FILTER_COLORS[type];

  return (
    <button
      type="button"
      onClick={onClick}
      className="h-10 w-10 flex items-center justify-center rounded-xl transition-all duration-200 active:scale-90"
      style={{
        border: active ? `1.5px solid ${colors.dot}` : "1px solid var(--outline-ghost)",
        background: active ? colors.bg : "white",
        color: active ? colors.text : "var(--on-surface-variant)",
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
