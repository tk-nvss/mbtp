"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface SearchHeaderConfig {
  query: string;
  setQuery: (q: string) => void;
  placeholder: string;
  compactPlaceholder?: string;
  onOpenFilter?: () => void;
  activeFilterCount?: number;
}

interface SearchHeaderContextValue {
  searchConfig: SearchHeaderConfig | null;
  setSearchConfig: React.Dispatch<React.SetStateAction<SearchHeaderConfig | null>>;
  isScrolled: boolean;
}

const SearchHeaderContext = createContext<SearchHeaderContextValue>({
  searchConfig: null,
  setSearchConfig: () => {},
  isScrolled: false,
});

export function SearchHeaderProvider({ children }: { children: React.ReactNode }) {
  const [searchConfig, setSearchConfig] = useState<SearchHeaderConfig | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const over = window.scrollY > 36;
      setIsScrolled((prev) => (prev !== over ? over : prev));
    };

    updateScroll();

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <SearchHeaderContext.Provider value={{ searchConfig, setSearchConfig, isScrolled }}>
      {children}
    </SearchHeaderContext.Provider>
  );
}

export function useSearchHeader() {
  return useContext(SearchHeaderContext);
}
