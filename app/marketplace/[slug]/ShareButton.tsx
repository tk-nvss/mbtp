"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

interface ShareButtonProps {
  title: string;
  price: number;
  url: string;
  imageUrl?: string;
  compact?: boolean;
}

export default function ShareButton({
  title,
  price,
  url,
  imageUrl,
  compact = false,
}: ShareButtonProps) {
  const [sharing, setSharing] = useState(false);

  const handleShare = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (sharing) return;
    setSharing(true);

    const fullUrl =
      url.startsWith("/") && typeof window !== "undefined"
        ? `${window.location.origin}${url}`
        : url;

    const shareText = `${title}\nPrice: ₹${price}\n${fullUrl}`;

    // Try Web Share API (native sheet on Android/iOS)
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        let filesToShare: File[] = [];

        if (imageUrl && navigator.canShare) {
          try {
            const res = await fetch(imageUrl);
            const blob = await res.blob();
            const file = new File([blob], "mlbb-account.jpg", {
              type: blob.type || "image/jpeg",
            });
            if (navigator.canShare({ files: [file] })) {
              filesToShare = [file];
            }
          } catch {
            // If image fetch fails (CORS or offline), proceed with text & URL
          }
        }

        if (filesToShare.length > 0) {
          await navigator.share({
            title,
            text: shareText,
            files: filesToShare,
          });
          setSharing(false);
          return;
        }

        await navigator.share({
          title,
          text: shareText,
        });
        setSharing(false);
        return;
      } catch (err: any) {
        if (err?.name === "AbortError") {
          // User dismissed the native share sheet
          setSharing(false);
          return;
        }
      }
    }

    // Direct WhatsApp fallback
    const encodedText = encodeURIComponent(shareText);
    window.open(`https://wa.me/?text=${encodedText}`, "_blank");
    setSharing(false);
  };

  if (compact) {
    return (
      <button
        onClick={handleShare}
        disabled={sharing}
        title="Share Account"
        aria-label="Share Account"
        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-[var(--border)] bg-[var(--background)]/70 hover:bg-[var(--accent)]/10 hover:border-[var(--accent)]/40 text-[var(--muted)] hover:text-[var(--accent)] flex items-center justify-center transition-all cursor-pointer shrink-0"
      >
        <Share2 size={11} />
      </button>
    );
  }

  return (
    <button
      onClick={handleShare}
      disabled={sharing}
      title="Share Account"
      aria-label="Share Account"
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-xs font-bold text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)]/40 transition-all cursor-pointer"
    >
      <Share2 size={13} className="text-[var(--accent)] shrink-0" />
      <span>Share</span>
    </button>
  );
}
