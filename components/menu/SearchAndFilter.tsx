"use client";

import React from "react";

interface SearchAndFilterProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilters: Set<string>;
  toggleFilter: (filter: string) => void;
  resultsCount?: number;
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  searchQuery,
  setSearchQuery,
  activeFilters,
  toggleFilter,
  resultsCount,
}) => {
  const isFilterActive = activeFilters.size > 0 || searchQuery.length > 0;

  return (
    <div className="px-5 py-4 flex flex-col gap-3">
      {/* Search Bar */}
      <div className="relative group">
        <span
          className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[1.25rem] text-black/40 group-focus-within:text-black transition-colors"
        >
          search
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for something delicious..."
          className="w-full h-12 pl-11 pr-4 bg-[#f3f4f5] rounded-2xl border-none text-[0.9375rem] text-black font-[family-name:var(--font-inter)] outline-none transition-all duration-300 focus:bg-white focus:ring-1 focus:ring-black placeholder:text-[#a1a1a1]"
        />
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 flex-wrap">
        <FilterPill label="Veg" active={activeFilters.has("veg")} onClick={() => toggleFilter("veg")} type="veg" />
        <FilterPill label="Non-Veg" active={activeFilters.has("nonveg")} onClick={() => toggleFilter("nonveg")} type="nonveg" />
        <FilterPill label="Bestsellers" active={activeFilters.has("bestseller")} onClick={() => toggleFilter("bestseller")} type="bestseller" />
      </div>

      {isFilterActive && resultsCount !== undefined && (
        <p className="text-[0.75rem] text-[#76777d] font-bold uppercase tracking-wider ml-1 mt-1">
          {resultsCount} results found
        </p>
      )}
    </div>
  );
};

interface FilterPillProps {
  label: string;
  active: boolean;
  onClick: () => void;
  type: "veg" | "nonveg" | "bestseller";
}

const FILTER_COLORS = {
  veg: { bg: "#eaf4ef", text: "#2D6A4F", dot: "#2D6A4F" },
  nonveg: { bg: "#fef0ef", text: "#C0392B", dot: "#C0392B" },
  bestseller: { bg: "#fff4ec", text: "#904d00", dot: "#904d00" },
};

const FilterPill: React.FC<FilterPillProps> = ({ label, active, onClick, type }) => {
  const colors = FILTER_COLORS[type];

  return (
    <button
      onClick={onClick}
      className="h-8 px-3 flex items-center gap-1.5 rounded-full text-[0.6875rem] font-semibold font-[family-name:var(--font-inter)] tracking-[0.02em] cursor-pointer transition-all duration-200 ease-in-out"
      style={{
        border: active ? `1.5px solid ${colors.dot}` : "1px solid rgba(0,0,0,0.08)",
        background: active ? colors.bg : "#f3f4f5",
        color: active ? colors.text : "#45464d",
      }}
    >
      {type === "veg" && (
        <div
          className="w-2 h-2 rounded-[2px]"
          style={{ background: active ? colors.dot : "#76777d" }}
        />
      )}
      {type === "nonveg" && (
        <div
          className="w-0 h-0"
          style={{
            borderLeft: "4px solid transparent",
            borderRight: "4px solid transparent",
            borderBottom: `7px solid ${active ? colors.dot : "#76777d"}`,
          }}
        />
      )}
      {type === "bestseller" && (
        <span
          className="material-symbols-outlined text-[0.75rem]"
          style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
        >
          star
        </span>
      )}
      {label}
    </button>
  );
};
