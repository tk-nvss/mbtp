"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gamepad2, Store } from "lucide-react";

export type SwitchModeTarget = "store" | "trade" | null;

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
  triggerModeSplash: (mode: "store" | "trade") => void;
}

const SearchHeaderContext = createContext<SearchHeaderContextValue>({
  searchConfig: null,
  setSearchConfig: () => {},
  isScrolled: false,
  triggerModeSplash: () => {},
});

export function SearchHeaderProvider({ children }: { children: React.ReactNode }) {
  const [searchConfig, setSearchConfig] = useState<SearchHeaderConfig | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [switchingMode, setSwitchingMode] = useState<SwitchModeTarget>(null);
  const splashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerModeSplash = useCallback((mode: "store" | "trade") => {
    if (splashTimerRef.current) clearTimeout(splashTimerRef.current);
    setSwitchingMode(mode);
    splashTimerRef.current = setTimeout(() => {
      setSwitchingMode(null);
      splashTimerRef.current = null;
    }, 420);
  }, []);

  useEffect(() => {
    return () => {
      if (splashTimerRef.current) clearTimeout(splashTimerRef.current);
    };
  }, []);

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
    <SearchHeaderContext.Provider value={{ searchConfig, setSearchConfig, isScrolled, triggerModeSplash }}>
      {children}

      {/* Quick Binance-style Mode Switch Splash Overlay */}
      <AnimatePresence>
        {switchingMode && (
          <motion.div
            key={`mode-splash-${switchingMode}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[99999] pointer-events-none flex flex-col items-center justify-center bg-[var(--background)]/92 backdrop-blur-2xl"
          >
            <div className="absolute w-56 h-56 rounded-full bg-[var(--accent)]/20 blur-3xl pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center text-center gap-2.5"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-blue-600 text-white shadow-[0_10px_28px_-6px_rgba(var(--accent-rgb),0.55)] border border-white/20 flex items-center justify-center">
                {switchingMode === "store" ? (
                  <Gamepad2 size={26} strokeWidth={2.2} />
                ) : (
                  <Store size={26} strokeWidth={2.2} />
                )}
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--foreground)]">
                  {switchingMode === "store" ? "Game Store" : "ID Trade"}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] mt-0.5">
                  {switchingMode === "store" ? "Instant Top-Up" : "Verified Marketplace"}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SearchHeaderContext.Provider>
  );
}

export function useSearchHeader() {
  return useContext(SearchHeaderContext);
}
