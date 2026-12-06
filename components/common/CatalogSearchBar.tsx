"use client";

import React from "react";
import { FiSearch, FiX, FiFilter } from "react-icons/fi";

export interface CatalogSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onFilterClick?: () => void;
  activeFilterCount?: number;
  filterAriaLabel?: string;
  filterTitle?: string;
  compact?: boolean;
  className?: string;
}

export default function CatalogSearchBar({
  value,
  onChange,
  placeholder = "Search...",
  onFilterClick,
  activeFilterCount = 0,
  filterAriaLabel = "Open filter options",
  filterTitle = "Filter",
  compact = false,
  className = "",
}: CatalogSearchBarProps) {
  return (
    <div
      className={`relative flex items-center w-full rounded-full border border-[var(--border)] bg-[var(--card)] shadow-xs transition-all focus-within:border-[var(--accent)]/50 focus-within:ring-2 focus-within:ring-[var(--accent)]/10 ${
        compact ? "h-8.5 px-1.5 sm:px-2" : "h-10 sm:h-11 px-2 sm:px-2.5"
      } ${className}`}
    >
      {/* SEARCH ICON */}
      <FiSearch
        size={compact ? 12 : 14}
        className={`text-[var(--muted)]/60 shrink-0 ${compact ? "ml-1" : "ml-1.5 sm:ml-2"}`}
      />

      {/* SEARCH INPUT */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`flex-1 bg-transparent text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]/50 min-w-0 font-sans ${
          compact ? "px-1.5 py-0.5 text-[11px] sm:text-xs" : "px-2.5 py-1 text-xs sm:text-sm"
        }`}
      />

      {/* CLEAR (X) BUTTON */}
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="p-1 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/[0.06] transition-colors mr-0.5 shrink-0 cursor-pointer"
        >
          <FiX size={compact ? 11 : 13} />
        </button>
      )}

      {/* VERTICAL DIVIDER & FILTER CONTROL */}
      {onFilterClick && (
        <>
          <div className={`w-[1px] bg-[var(--border)] shrink-0 ${compact ? "h-3.5 mx-0.5" : "h-4.5 mx-1"}`} />
          <button
            type="button"
            onClick={onFilterClick}
            aria-label={filterAriaLabel}
            title={filterTitle}
            className={`relative flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer shrink-0 ${
              compact ? "w-6.5 h-6.5" : "w-7.5 h-7.5 sm:w-8 sm:h-8"
            } ${
              activeFilterCount > 0
                ? "bg-[var(--accent)] text-white shadow-xs"
                : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5"
            }`}
          >
            <FiFilter size={compact ? 11 : 13} />
            {activeFilterCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center bg-white text-black rounded-full text-[8px] font-black border border-[var(--card)]">
                {activeFilterCount}
              </span>
            )}
          </button>
        </>
      )}
    </div>
  );
}
