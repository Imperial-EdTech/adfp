"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function PortalNav({ links }: { links: { href: string; label: string }[] }) {
  const path = usePathname();
  return (
    <>
      {links.map((l) => {
        const on = l.href === "/portal" ? path === l.href : path === l.href || path.startsWith(`${l.href}/`);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={on ? "page" : undefined}
            className={`rounded-full px-3 py-1.5 transition ${on ? "bg-white text-brand-indigo-dark" : "hover:bg-white/10"}`}
          >
            {l.label}
          </Link>
        );
      })}
    </>
  );
}
