"use client";

import React, { useEffect } from "react";
import CatalogSearchBar from "./CatalogSearchBar";
import { useSearchHeader } from "@/context/SearchHeaderContext";

export interface TopSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  compactPlaceholder?: string;
  onFilterClick?: () => void;
  activeFilterCount?: number;
  filterAriaLabel?: string;
  filterTitle?: string;
  className?: string;
}

export default function TopSearchBar({
  value,
  onChange,
  placeholder,
  compactPlaceholder,
  onFilterClick,
  activeFilterCount = 0,
  filterAriaLabel = "Open filter options",
  filterTitle = "Filter",
  className = "",
}: TopSearchBarProps) {
  const { setSearchConfig, isScrolled } = useSearchHeader();

  useEffect(() => {
    setSearchConfig({
      query: value,
      setQuery: onChange,
      placeholder,
      compactPlaceholder,
      onOpenFilter: onFilterClick,
      activeFilterCount,
    });
  }, [value, onChange, placeholder, compactPlaceholder, onFilterClick, activeFilterCount, setSearchConfig]);

  useEffect(() => {
    return () => setSearchConfig(null);
  }, [setSearchConfig]);

  return (
    <div
      className={`transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"
      } ${className}`}
    >
      <CatalogSearchBar
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFilterClick={onFilterClick}
        activeFilterCount={activeFilterCount}
        filterAriaLabel={filterAriaLabel}
        filterTitle={filterTitle}
      />
    </div>
  );
}
