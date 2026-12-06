"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Crown, Clock, XCircle, Globe } from "lucide-react";
import ShareButton from "@/app/marketplace/[slug]/ShareButton";

interface IdCardProps {
  item: any;
  viewMode?: "grid" | "list";
}

function getRentDisplay(rent: any) {
  if (!rent?.available) return null;

  const price = rent.price;
  const duration = rent.durationHours || 24;

  if (rent.isRented) {
    if (rent.availableAgainAt) {
      const diff = new Date(rent.availableAgainAt).getTime() - Date.now();
      if (diff > 0) {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const days = Math.floor(hours / 24);

        const timeStr = days > 0
          ? `${days}d ${hours % 24}h`
          : `${hours}h ${minutes}m`;

        return {
          isRented: true,
          label: `On Rent • Avail in ${timeStr}`,
          color: "bg-amber-400 text-black border border-amber-300",
          footerText: `Avail in ${timeStr}`,
        };
      }
    }
    return {
      isRented: true,
      label: "Currently On Rent",
      color: "bg-amber-400 text-black border border-amber-300",
      footerText: "On Rent",
    };
  }

  return {
    isRented: false,
    label: `Rent ₹${price}/${duration}h`,
    color: "bg-emerald-500 text-black border border-emerald-400",
    footerText: `₹${price}/${duration}h`,
  };
}

export default function IdCard({ item, viewMode = "grid" }: IdCardProps) {
  const totalHeroes = item.heroes?.total ?? item.heroes;
  const totalSkins = item.skins?.total ?? item.skins;
  const collectionTier =
    item.collection?.tier ||
    item.collectionLevel ||
    (typeof item.collection === "string" ? item.collection : null);

  const isUnstocked = item.stockStatus === "unstocked";
  const rentDisplay = getRentDisplay(item.rent);

  if (viewMode === "list") {
    return (
      <Link
        href={`/marketplace/${item.slug || item.id}`}
        className={`group relative w-full min-w-0 rounded-2xl overflow-hidden border transition-all duration-200 flex items-center gap-2.5 sm:gap-3 p-2 sm:p-3 active:scale-[0.99] ${
          isUnstocked
            ? "bg-[var(--card)]/60 border-red-500/30 opacity-80"
            : "bg-[var(--card)] border-[var(--border)] hover:border-[var(--accent)]/60 hover:shadow-md"
        }`}
      >
        <div className="relative w-20 h-16 sm:w-28 sm:h-20 rounded-xl overflow-hidden bg-black/20 shrink-0">
          <Image
            src={item.media?.images?.[0] || item.image || "/logo.png"}
            alt={item.title || "Gaming ID"}
            fill
            unoptimized
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
              isUnstocked ? "grayscale-[40%]" : ""
            }`}
          />
          {isUnstocked && (
            <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-full text-[8px] font-black uppercase bg-red-600 text-white">
              OOS
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between gap-1 text-[var(--foreground)]">
          <div className="flex items-center justify-between gap-1.5 min-w-0">
            <div className="flex items-center gap-1 flex-wrap min-w-0">
              {item.id && (
                <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-[var(--foreground)]/[0.06] border border-[var(--border)] text-[var(--muted)]">
                  {item.id}
                </span>
              )}
              {collectionTier && (
                <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-amber-500/15 border border-amber-500/30 text-amber-500 items-center gap-1">
                  <Crown size={9} />
                  {collectionTier}
                </span>
              )}
              {item.account?.server && (
                <span className="text-[8px] sm:text-[9px] uppercase font-bold text-[var(--muted)] bg-[var(--foreground)]/[0.04] px-1.5 py-0.5 rounded border border-[var(--border)]">
                  {item.account.server}
                </span>
              )}
            </div>
            <div className="shrink-0">
              <ShareButton
                title={item.title}
                price={item.price}
                url={`/marketplace/${item.slug || item.id}`}
                imageUrl={item.media?.images?.[0] || item.image}
              />
            </div>
          </div>

          <h2 className="font-bold text-xs sm:text-sm leading-snug line-clamp-1 group-hover:text-[var(--accent)] transition-colors">
            {item.title}
          </h2>

          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-baseline gap-2 flex-wrap min-w-0">
              <span
                className={`text-xs sm:text-base font-black leading-none ${
                  isUnstocked ? "text-red-400 text-[11px] uppercase" : "text-[var(--accent)]"
                }`}
              >
                {isUnstocked ? "Unstocked" : `₹${Number(item.price).toLocaleString("en-IN")}`}
              </span>
              {rentDisplay && (
                <span
                  className={`text-[10px] font-black leading-none ${
                    rentDisplay.isRented ? "text-amber-500" : "text-emerald-500"
                  }`}
                >
                  {rentDisplay.footerText}
                </span>
              )}
            </div>

            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-[var(--accent)] to-blue-600 text-white flex items-center justify-center shrink-0">
              <ArrowUpRight size={13} />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/marketplace/${item.slug || item.id}`}
      className={`group relative rounded-2xl overflow-hidden
                 border transition-all duration-300 flex flex-col
                 hover:-translate-y-1 active:scale-[0.985]
                 will-change-transform ${
                   isUnstocked
                     ? "bg-[var(--card)]/60 border-red-500/30 opacity-80"
                     : "bg-[var(--card)] border-[var(--border)] hover:border-[var(--accent)]/60 hover:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)]"
                 }`}
    >
      {/* ── IMAGE THUMBNAIL ── */}
      <div className="relative h-20 sm:h-32 w-full overflow-hidden bg-black/20 shrink-0">
        <Image
          src={item.media?.images?.[0] || item.image || "/logo.png"}
          alt={item.title || "Gaming ID"}
          fill
          unoptimized
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
            isUnstocked ? "grayscale-[40%]" : ""
          }`}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* STOCK STATUS BADGE OR GAME BADGE (TOP LEFT) */}
        <div className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 flex items-center gap-1 z-10">
          {isUnstocked ? (
            <span className="px-1.5 sm:px-2.5 py-0.5 rounded-full text-[8px] sm:text-[10px] font-black uppercase tracking-wider bg-red-600 text-white shadow-md backdrop-blur-xs flex items-center gap-0.5 sm:gap-1">
              <XCircle size={9} />
              <span className="sm:hidden">OOS</span>
              <span className="hidden sm:inline">Out of Stock</span>
            </span>
          ) : (
            item.id && (
              <span className="px-1.5 sm:px-2 py-0.5 rounded-md text-[8px] sm:text-[9px] font-black uppercase tracking-wider bg-black/60 backdrop-blur-md text-white/90 border border-white/10">
                {item.id}
              </span>
            )
          )}

          {/* Game Pill Badge */}
          {item.game && item.game !== "mlbb" && (
            <span className="px-1.5 sm:px-2 py-0.5 rounded-md text-[8px] sm:text-[9px] font-black uppercase tracking-wider bg-[var(--accent)] text-white shadow-xs">
              {item.game === "coc" ? "COC ⚔️" : item.game === "bgmi" ? "BGMI 🎯" : item.game === "freefire" ? "FF 🔥" : item.game === "valorant" ? "VALO ⚡" : item.game.toUpperCase()}
            </span>
          )}
        </div>

        {/* RENT STATUS BADGE (TOP RIGHT) */}
        {rentDisplay && (
          <span
            className={`absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 px-1.5 sm:px-2.5 py-0.5 rounded-full text-[8px] sm:text-[10px] font-black uppercase tracking-wider shadow-md backdrop-blur-xs flex items-center gap-0.5 sm:gap-1 ${rentDisplay.color}`}
          >
            {rentDisplay.isRented && <Clock size={9} />}
            <span className="sm:hidden">{rentDisplay.footerText}</span>
            <span className="hidden sm:inline">{rentDisplay.label}</span>
          </span>
        )}

        {/* COLLECTION BADGE (ON IMAGE BOTTOM) */}
        {collectionTier && (
          <div className="absolute bottom-1.5 left-1.5 sm:bottom-2.5 sm:left-2.5 px-1.5 sm:px-2.5 py-0.5 rounded-full text-[8px] sm:text-[10px] font-black uppercase tracking-wider bg-black/70 backdrop-blur-md border border-amber-500/30 text-amber-400 flex items-center gap-1 shadow-sm max-w-[calc(100%-12px)] truncate">
            <Crown size={10} className="text-amber-400 shrink-0" />
            <span className="truncate">{collectionTier}</span>
          </div>
        )}
      </div>

      {/* ── CLEAN CARD BODY ── */}
      <div className="p-2 sm:p-2.5 flex-1 flex flex-col justify-between space-y-1 sm:space-y-1.5 text-[var(--foreground)] min-w-0">
        <div className="space-y-1 min-w-0">
          {/* TITLE */}
          <h2 className="font-bold text-[11px] sm:text-sm leading-snug line-clamp-1 group-hover:text-[var(--accent)] transition-colors">
            {item.title}
          </h2>

          {/* REGION / SERVER & SHARE */}
          <div className="flex items-center justify-between gap-1 min-w-0">
            <div className="min-w-0 truncate">
              {item.account?.server && (
                <span className="inline-flex items-center gap-1 text-[8px] sm:text-[10px] uppercase font-bold text-[var(--muted)] bg-[var(--foreground)]/[0.04] px-1.5 sm:px-2 py-0.5 rounded border border-[var(--border)] truncate max-w-full">
                  <Globe size={9} className="shrink-0 opacity-70" />
                  <span className="truncate">{item.account.server}</span>
                </span>
              )}
            </div>
            <div className="shrink-0">
              <ShareButton
                compact
                title={item.title}
                price={item.price}
                url={`/marketplace/${item.slug || item.id}`}
                imageUrl={item.media?.images?.[0] || item.image}
              />
            </div>
          </div>
        </div>

        {/* PRICE & ACTION FOOTER */}
        <div className="pt-1 sm:pt-1.5 border-t border-[var(--border)]/60 flex items-end justify-between gap-1 min-w-0">
          <div className="min-w-0">
            <div className="text-[8px] sm:text-[9px] uppercase font-bold tracking-wider text-[var(--muted)]">
              {isUnstocked ? "Status" : "Buy Price"}
            </div>
            <div
              className={`text-xs sm:text-base font-black leading-none mt-0.5 truncate ${
                isUnstocked ? "text-red-400 text-[10px] sm:text-xs font-bold uppercase" : "text-[var(--accent)]"
              }`}
            >
              {isUnstocked ? "Unstocked" : `₹${Number(item.price).toLocaleString("en-IN")}`}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {rentDisplay && (
              <div className="text-right hidden sm:block">
                <div className="text-[9px] uppercase font-bold tracking-wider text-[var(--muted)]">
                  Rent
                </div>
                <div
                  className={`text-xs font-black leading-none mt-0.5 ${
                    rentDisplay.isRented
                      ? "text-amber-500 dark:text-amber-400"
                      : "text-emerald-500"
                  }`}
                >
                  {rentDisplay.footerText}
                </div>
              </div>
            )}

            <div className="w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 rounded-full bg-gradient-to-br from-[var(--accent)] to-blue-600 text-white shadow-sm shadow-[var(--accent)]/30 group-hover:scale-105 flex items-center justify-center transition-all">
              <ArrowUpRight size={12} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
