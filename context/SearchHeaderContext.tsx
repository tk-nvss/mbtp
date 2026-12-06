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
    }, 520);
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

  const isTrade = switchingMode === "trade";

  return (
    <SearchHeaderContext.Provider value={{ searchConfig, setSearchConfig, isScrolled, triggerModeSplash }}>
      {children}

      {/* Smooth Binance-style Mode Switch Splash Overlay */}
      <AnimatePresence>
        {switchingMode && (
          <motion.div
            key={`mode-splash-${switchingMode}`}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[99999] pointer-events-none flex flex-col items-center justify-center bg-[var(--background)] overflow-hidden"
          >
            {/* Moving Ambient Gradient Orbs */}
            <motion.div
              initial={{ x: isTrade ? 60 : -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute w-72 h-72 rounded-full blur-3xl pointer-events-none ${
                isTrade ? "bg-emerald-500/18" : "bg-blue-500/18"
              }`}
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.15, opacity: 0.7 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute w-48 h-48 rounded-full bg-[var(--accent)]/15 blur-2xl pointer-events-none"
            />

            <div className="relative flex flex-col items-center text-center gap-3.5">
              {/* Animated Icon Assembly */}
              <div className="relative flex items-center justify-center">
                {/* Expanding Pulse Ripple */}
                <motion.div
                  initial={{ scale: 0.85, opacity: 0.6 }}
                  animate={{ scale: 1.55, opacity: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className={`absolute w-16 h-16 rounded-2xl border-2 ${
                    isTrade ? "border-emerald-400/50" : "border-sky-400/50"
                  }`}
                />

                {/* Rotating Orbital Ring */}
                <motion.div
                  initial={{ rotate: 0, scale: 0.9, opacity: 0 }}
                  animate={{ rotate: 180, scale: 1.12, opacity: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute w-[74px] h-[74px] rounded-full border border-dashed border-[var(--accent)]/40"
                />

                {/* Center Emblem */}
                <motion.div
                  initial={{ opacity: 0, x: isTrade ? 22 : -22, scale: 0.82, rotate: isTrade ? 8 : -8 }}
                  animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className={`relative w-16 h-16 rounded-2xl text-white border border-white/20 flex items-center justify-center shadow-xl ${
                    isTrade
                      ? "bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/35"
                      : "bg-gradient-to-br from-[var(--accent)] to-blue-600 shadow-blue-500/35"
                  }`}
                >
                  {isTrade ? (
                    <Store size={28} strokeWidth={2.2} />
                  ) : (
                    <Gamepad2 size={28} strokeWidth={2.2} />
                  )}
                </motion.div>
              </div>

              {/* Staggered Title & Subtitle */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-0.5"
              >
                <p className="text-sm font-black uppercase tracking-[0.22em] text-[var(--foreground)]">
                  {isTrade ? "ID Trade" : "Game Store"}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                  {isTrade ? "Verified Marketplace" : "Instant Top-Up"}
                </p>
              </motion.div>

              {/* Moving Progress Bar */}
              <div className="w-24 h-1 rounded-full bg-[var(--foreground)]/10 overflow-hidden">
                <motion.div
                  initial={{ x: isTrade ? "-100%" : "100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full h-full rounded-full ${
                    isTrade
                      ? "bg-gradient-to-r from-emerald-400 to-teal-500"
                      : "bg-gradient-to-r from-[var(--accent)] to-blue-500"
                  }`}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SearchHeaderContext.Provider>
  );
}

export function useSearchHeader() {
  return useContext(SearchHeaderContext);
}
