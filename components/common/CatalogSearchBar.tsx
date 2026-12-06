"use client";

import React from "react";
import { FiSearch, FiX, FiGrid, FiList, FiFilter } from "react-icons/fi";

export interface CatalogSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onFilterClick?: () => void;
  activeFilterCount?: number;
  filterAriaLabel?: string;
  filterTitle?: string;
  viewMode?: "grid" | "list";
  onViewModeChange?: (mode: "grid" | "list") => void;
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
  viewMode,
  onViewModeChange,
  className = "",
}: CatalogSearchBarProps) {
  return (
    <div
      className={`relative flex items-center w-full h-10 sm:h-11 rounded-full border border-[var(--border)] bg-[var(--card)] px-2 sm:px-2.5 shadow-xs transition-all focus-within:border-[var(--accent)]/50 focus-within:ring-2 focus-within:ring-[var(--accent)]/10 ${className}`}
    >
      {/* SEARCH ICON */}
      <FiSearch size={14} className="text-[var(--muted)]/60 shrink-0 ml-1.5 sm:ml-2" />

      {/* SEARCH INPUT */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent px-2.5 py-1 text-xs sm:text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]/50 min-w-0 font-sans"
      />

      {/* CLEAR (X) BUTTON */}
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="p-1 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/[0.06] transition-colors mr-1 shrink-0 cursor-pointer"
        >
          <FiX size={13} />
        </button>
      )}

      {/* VERTICAL DIVIDER */}
      {(onViewModeChange || onFilterClick) && (
        <div className="w-[1px] h-4.5 bg-[var(--border)] mx-1 shrink-0" />
      )}

      {/* VIEW TOGGLE & FILTER CONTROLS */}
      <div className="flex items-center gap-0.5 shrink-0">
        {onViewModeChange && (
          <>
            {[
              { id: "grid" as const, icon: FiGrid, label: "Grid view" },
              { id: "list" as const, icon: FiList, label: "List view" },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => onViewModeChange(mode.id)}
                aria-label={`Switch to ${mode.label}`}
                title={mode.label}
                className={`w-7.5 h-7.5 sm:w-8 sm:h-8 flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
                  viewMode === mode.id
                    ? "bg-[var(--foreground)] text-[var(--background)] shadow-xs"
                    : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5"
                }`}
              >
                <mode.icon size={13} />
              </button>
            ))}

            {onFilterClick && (
              <div className="w-[1px] h-3.5 bg-[var(--border)]/70 mx-0.5 shrink-0" />
            )}
          </>
        )}

        {onFilterClick && (
          <button
            type="button"
            onClick={onFilterClick}
            aria-label={filterAriaLabel}
            title={filterTitle}
            className={`relative flex items-center justify-center w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-full transition-all duration-200 cursor-pointer ${
              activeFilterCount > 0
                ? "bg-[var(--accent)] text-white shadow-xs"
                : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5"
            }`}
          >
            <FiFilter size={13} />
            {activeFilterCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center bg-white text-black rounded-full text-[8px] font-black border border-[var(--card)]">
                {activeFilterCount}
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
