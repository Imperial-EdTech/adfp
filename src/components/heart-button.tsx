"use client";

import { HEART } from "@/components/header-icons";
import { toggleSaved, useWishlist } from "@/lib/wishlist-store";

export function HeartButton({ deviceId, name, className = "" }: { deviceId: string; name: string; className?: string }) {
  const on = useWishlist().includes(deviceId);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${on ? "Remove" : "Save"} ${name} ${on ? "from" : "to"} your wishlist`}
      onClick={() => toggleSaved(deviceId)}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white shadow-md transition hover:scale-110 active:scale-95 ${on ? "text-brand-red" : "text-brand-indigo-dark"} ${className}`}
    >
      <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d={HEART} />
      </svg>
    </button>
  );
}
