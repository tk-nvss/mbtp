"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Gamepad2, Store } from "lucide-react";
import { useSearchHeader } from "@/context/SearchHeaderContext";

export default function StoreModeToggle({ compact = false }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const { triggerModeSplash } = useSearchHeader();

  useEffect(() => {
    setMounted(true);
    router.prefetch("/");
    router.prefetch("/marketplace");
  }, [router]);

  const isTradeActive = Boolean(pathname?.startsWith("/marketplace") || pathname?.startsWith("/idsonsell"));
  const isTopupActive = !isTradeActive;

  const handleToggle = (mode) => {
    if (mode === "topup" && !isTopupActive) {
      triggerModeSplash("store");
      router.push("/");
    } else if (mode === "trade" && !isTradeActive) {
      triggerModeSplash("trade");
      router.push("/marketplace");
    }
  };

  return (
    <div
      role="group"
      aria-label="Mode Switcher"
      className={`relative inline-flex items-center rounded-full bg-[var(--foreground)]/[0.04] dark:bg-white/[0.06] border border-[var(--border)] shadow-xs select-none backdrop-blur-md shrink-0 ${
        compact ? "p-0.5" : "p-1"
      }`}
    >
      {/* Sliding Active Pill Background */}
      {mounted && (
        <motion.div
          className={`absolute rounded-full bg-[var(--accent)] shadow-sm shadow-[var(--accent)]/30 pointer-events-none ${
            compact ? "top-0.5 bottom-0.5" : "top-1 bottom-1"
          }`}
          initial={false}
          animate={{
            left: isTradeActive ? "calc(50% + 1px)" : compact ? "2px" : "4px",
            right: isTradeActive ? (compact ? "2px" : "4px") : "calc(50% + 1px)",
          }}
          transition={{ type: "spring", stiffness: 450, damping: 32 }}
        />
      )}

      {/* Button 1: Game Store (🎮 Store) */}
      <button
        onClick={() => handleToggle("topup")}
        className={`relative z-10 flex items-center justify-center rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-colors duration-200 cursor-pointer whitespace-nowrap ${
          compact ? "w-7 h-7 p-0" : "gap-1.5 px-3 py-1"
        } ${
          isTopupActive
            ? "text-white"
            : "text-[var(--foreground)]/70 hover:text-[var(--foreground)]"
        }`}
        aria-label="Game Store"
        title="Game Store"
      >
        <Gamepad2
          size={compact ? 13 : 13}
          strokeWidth={2.4}
          className={`shrink-0 transition-transform duration-200 ${
            isTopupActive ? "scale-110 text-white fill-white/20" : ""
          }`}
        />
        {!compact && <span className="whitespace-nowrap">Store</span>}
      </button>

      {/* Button 2: Trade / ID Marketplace (🏷️ Trade) */}
      <button
        onClick={() => handleToggle("trade")}
        className={`relative z-10 flex items-center justify-center rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-colors duration-200 cursor-pointer whitespace-nowrap ${
          compact ? "w-7 h-7 p-0" : "gap-1.5 px-3 py-1"
        } ${
          isTradeActive
            ? "text-white"
            : "text-[var(--foreground)]/70 hover:text-[var(--foreground)]"
        }`}
        aria-label="ID Marketplace / Trade"
        title="ID Marketplace / Trade"
      >
        <Store
          size={compact ? 13 : 13}
          strokeWidth={2.4}
          className={`shrink-0 transition-transform duration-200 ${
            isTradeActive ? "scale-110 text-white fill-white/20" : ""
          }`}
        />
        {!compact && <span className="whitespace-nowrap">Trade</span>}
      </button>
    </div>
  );
}
