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
    <div style={{ padding: "0.75rem 1rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
      {/* Search Bar */}
      <div style={{ position: "relative" }}>
        <span
          className="material-symbols-outlined"
          style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "1.125rem",
            color: "#7c839b",
          }}
        >
          search
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search dishes..."
          style={{
            width: "100%",
            height: 42,
            paddingLeft: 40,
            paddingRight: 16,
            background: "#f3f4f5",
            borderRadius: "0.75rem",
            border: "2px solid transparent",
            fontSize: "0.875rem",
            color: "#191c1d",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            outline: "none",
            transition: "border-color 0.2s, background 0.2s",
            boxSizing: "border-box",
          }}
          onFocus={(e) => {
            e.currentTarget.style.background = "#ffffff";
            e.currentTarget.style.borderColor = "rgba(19,27,46,0.15)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.background = "#f3f4f5";
            e.currentTarget.style.borderColor = "transparent";
          }}
        />
      </div>

      {/* Filter Pills */}
      <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
        <FilterPill label="Veg" active={activeFilters.has("veg")} onClick={() => toggleFilter("veg")} type="veg" />
        <FilterPill label="Non-Veg" active={activeFilters.has("nonveg")} onClick={() => toggleFilter("nonveg")} type="nonveg" />
        <FilterPill label="Bestsellers" active={activeFilters.has("bestseller")} onClick={() => toggleFilter("bestseller")} type="bestseller" />
      </div>

      {isFilterActive && resultsCount !== undefined && (
        <p style={{ fontSize: "0.6875rem", color: "#7c839b", fontFamily: "var(--font-inter), Inter, sans-serif", marginLeft: 4 }}>
          Showing {resultsCount} results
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

const FilterPill: React.FC<FilterPillProps> = ({ label, active, onClick, type }) => {
  const getColors = () => {
    switch (type) {
      case "veg":
        return { bg: "#eaf4ef", text: "#2D6A4F", dot: "#2D6A4F" };
      case "nonveg":
        return { bg: "#fef0ef", text: "#C0392B", dot: "#C0392B" };
      case "bestseller":
        return { bg: "#fff4ec", text: "#904d00", dot: "#904d00" };
    }
  };

  const colors = getColors();

  return (
    <button
      onClick={onClick}
      style={{
        height: 32,
        padding: "0 0.75rem",
        display: "flex",
        alignItems: "center",
        gap: "0.375rem",
        borderRadius: "9999px",
        border: active ? `1.5px solid ${colors.dot}` : "1px solid rgba(0,0,0,0.08)",
        background: active ? colors.bg : "#f3f4f5",
        color: active ? colors.text : "#45464d",
        fontSize: "0.6875rem",
        fontWeight: 600,
        fontFamily: "var(--font-inter), Inter, sans-serif",
        letterSpacing: "0.02em",
        cursor: "pointer",
        transition: "all 0.2s ease",
      }}
    >
      {type === "veg" && (
        <div style={{ width: 8, height: 8, borderRadius: 2, background: active ? colors.dot : "#76777d" }} />
      )}
      {type === "nonveg" && (
        <div style={{ width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderBottom: `7px solid ${active ? colors.dot : "#76777d"}` }} />
      )}
      {type === "bestseller" && (
        <span className="material-symbols-outlined" style={{ fontSize: "0.75rem", fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}>star</span>
      )}
      {label}
    </button>
  );
};
