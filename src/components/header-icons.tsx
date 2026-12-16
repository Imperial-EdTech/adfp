"use client";

import Link from "next/link";
import { useApply } from "@/lib/apply-store";
import { useWishlist } from "@/lib/wishlist-store";

export const iconButton =
  "relative flex h-10 w-10 flex-none items-center justify-center rounded-full border-2 border-brand-line text-brand-heading transition hover:border-brand-indigo active:scale-95";

function Icon({ d, filled = false }: { d: string; filled?: boolean }) {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export const HEART = "M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.1-8.5 11.2-8.5 11.2Z";
const CART = "M3 4h2.2l2.3 11h10.8l2.2-8H6.2M9.5 20h.01M17 20h.01";
const PERSON = "M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5";

function Count({ n }: { n: number }) {
  if (n === 0) return null;
  return (
    <span aria-hidden className="pop absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1 text-[11px] font-extrabold text-white">
      {n}
    </span>
  );
}

/** Wishlist, application (cart) and account, in that order, on every page. */
export function HeaderIcons() {
  const saved = useWishlist().length;
  const bag = useApply().bag.length;
  return (
    <>
      <Link href="/wishlist" className={iconButton} aria-label={`Wishlist, ${saved} saved`} title="Wishlist">
        <Icon d={HEART} />
        <Count n={saved} />
      </Link>
      <Link href="/apply" className={iconButton} aria-label={`My application, ${bag} ${bag === 1 ? "device" : "devices"}`} title="My application">
        <Icon d={CART} />
        <Count n={bag} />
      </Link>
      <Link href="/account" className={iconButton} aria-label="My account" title="My account">
        <Icon d={PERSON} />
      </Link>
    </>
  );
}
