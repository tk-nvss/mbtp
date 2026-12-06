"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiRefreshCw, FiCalendar } from "react-icons/fi";
import { Wallet, PackageCheck } from "lucide-react";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/useAuthStore";
import { useBuyStore } from "@/store/useBuyStore";

interface LatestOrder {
  orderId: string;
  gameSlug: string;
  itemSlug?: string;
  itemName: string;
  price: number;
  createdAt: string;
}

function formatGameName(slug?: string): string {
  if (!slug) return "";
  const s = slug.toLowerCase();
  if (s.includes("sgmy")) return "SG/MY MLBB";
  if (s.includes("double")) return "MLBB Double";
  if (s.includes("philippines") || s.includes("mlbb-ph")) return "MLBB PH";
  if (s.includes("mobile-legends") || s.includes("mlbb")) return "Mobile Legends";
  if (s.includes("bgmi") || s.includes("pubg")) return "BGMI";
  if (s.includes("honor-of-kings")) return "Honor of Kings";
  if (s.includes("genshin")) return "Genshin Impact";
  if (s.includes("starlight")) return "Starlight";
  return slug
    .replace(/\d+$/, "")
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/**
 * Compact, user-specific home summary card showing:
 * - Wallet balance (non-clickable stat)
 * - Total order count (non-clickable stat)
 * - Last order item, price, date & one-tap Reorder
 * Only renders for authenticated users.
 */
export default function UserQuickSummary() {
  const { token, user, walletBalance, _hasHydrated } = useAuthStore();
  const [latestOrder, setLatestOrder] = useState<LatestOrder | null>(null);
  const [totalOrders, setTotalOrders] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const isAuthenticated = _hasHydrated && Boolean(token && user);

  useEffect(() => {
    if (!isAuthenticated) {
      setLatestOrder(null);
      setTotalOrders(0);
      setLoading(false);
      return;
    }

    let mounted = true;
    setLoading(true);

    api
      .post("/api/order/user", {
        page: 1,
        limit: 1,
        sortBy: "newest",
      })
      .then((res) => {
        if (!mounted || !res.data?.success) return;
        const first = res.data.orders?.[0] || null;
        setLatestOrder(first);
        setTotalOrders(Number(res.data.totalCount) || 0);
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [isAuthenticated]);

  const formattedDate = latestOrder?.createdAt
    ? new Date(latestOrder.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const reorderHref = latestOrder?.gameSlug
    ? latestOrder.itemSlug
      ? `/games/${latestOrder.gameSlug}/buy/${latestOrder.itemSlug}`
      : `/games/${latestOrder.gameSlug}`
    : "/games";

  const handleReorderClick = () => {
    if (latestOrder?.gameSlug && latestOrder?.itemSlug) {
      useBuyStore.getState().setSelectedBuyItem({
        slug: latestOrder.gameSlug,
        itemSlug: latestOrder.itemSlug,
        name: latestOrder.itemName,
        price: latestOrder.price,
      });
    }
  };

  return (
    <section className="relative py-1.5 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-blue-500/[0.06] via-[var(--card)] to-emerald-500/[0.06] px-3 py-2.5 sm:px-4 sm:py-3 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4">
          {/* Minimal Subtle Background SVG */}
          <svg
            className="absolute right-0 top-0 w-40 h-40 text-[var(--foreground)] opacity-[0.04] pointer-events-none"
            viewBox="0 0 160 160"
            fill="none"
            aria-hidden="true"
          >
            <path d="M160 0C120 20 100 60 110 110C120 140 140 155 160 160" stroke="currentColor" strokeWidth="1.2" />
            <path d="M160 28C132 42 118 72 126 108" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
          </svg>

          {/* Top / Left: Wallet & Total Orders with Divider (No inner cards) */}
          <div className="relative z-10 flex items-center justify-between md:justify-start gap-3 sm:gap-5">
            {/* Wallet */}
            <div className="flex items-center gap-2 min-w-0 flex-1 md:flex-initial md:min-w-[140px]">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-sky-500/10 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                <Wallet size={14} strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 leading-none mb-0.5">
                  Wallet
                </p>
                <p className="text-xs sm:text-sm font-black text-[var(--foreground)] tabular-nums truncate">
                  {!isAuthenticated ? "—" : `₹${Number(walletBalance || 0).toFixed(2)}`}
                </p>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="w-px h-7 bg-[var(--border)]/80 shrink-0" />

            {/* Total Orders */}
            <div className="flex items-center gap-2 min-w-0 flex-1 md:flex-initial md:min-w-[135px]">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <PackageCheck size={14} strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 leading-none mb-0.5">
                  Total Orders
                </p>
                <p className="text-xs sm:text-sm font-black text-[var(--foreground)] tabular-nums truncate">
                  {!isAuthenticated || loading ? "—" : totalOrders}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom / Right: Last Order + Reorder (Divider, No inner card) */}
          <div className="relative z-10 flex items-center justify-between md:justify-end gap-2.5 pt-2 md:pt-0 md:pl-4 border-t md:border-t-0 md:border-l border-[var(--border)]/70">
            {!isAuthenticated ? (
              <div className="flex items-center justify-between w-full md:w-auto gap-3">
                <span className="text-xs text-[var(--muted)] font-medium">Login to view orders</span>
                <Link
                  href="/login"
                  className="shrink-0 px-3.5 py-2 rounded-xl bg-gradient-to-b from-[var(--accent)] to-blue-600 text-white text-xs font-semibold hover:brightness-105 transition-all"
                >
                  Login
                </Link>
              </div>
            ) : loading ? (
              <div className="h-8 w-44 rounded-lg bg-[var(--foreground)]/[0.06] animate-pulse" />
            ) : latestOrder ? (
              <>
                <div className="min-w-0 text-left md:text-right">
                  <div className="flex items-center md:justify-end gap-1.5">
                    <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-[var(--accent)]/12 text-[var(--accent)] border border-[var(--accent)]/25 shrink-0">
                      Last
                    </span>
                    <p className="text-[11px] sm:text-xs font-bold text-[var(--foreground)] truncate max-w-[140px] sm:max-w-[180px]">
                      {latestOrder.itemName}
                    </p>
                    {latestOrder.gameSlug && (
                      <span className="text-[10px] font-bold text-[var(--accent)] truncate max-w-[110px] shrink-0">
                        · {formatGameName(latestOrder.gameSlug)}
                      </span>
                    )}
                  </div>
                  <p className="text-[9px] text-[var(--muted)] flex items-center md:justify-end gap-1 mt-0.5">
                    <FiCalendar size={9} />
                    <span>{formattedDate}</span>
                  </p>
                </div>

                <Link
                  href={reorderHref}
                  onClick={handleReorderClick}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-b from-[var(--accent)] to-blue-600 text-white text-[11px] font-semibold hover:brightness-105 active:scale-[0.98] transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_12px_-3px_rgba(var(--accent-rgb),0.45)]"
                >
                  <FiRefreshCw size={11} />
                  <span>Reorder</span>
                </Link>
              </>
            ) : (
              <div className="flex items-center justify-between w-full md:w-auto gap-3">
                <span className="text-xs text-[var(--muted)] font-medium">No orders yet</span>
                <Link
                  href="/games"
                  className="shrink-0 px-3.5 py-2 rounded-xl bg-gradient-to-b from-[var(--accent)] to-blue-600 text-white text-xs font-semibold hover:brightness-105 transition-all"
                >
                  Shop Now
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
