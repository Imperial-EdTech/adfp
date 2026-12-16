"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { toggleDevice, useApply } from "@/lib/apply-store";

export function AddToApplicationButton({ deviceId, className = "" }: { deviceId: string; className?: string }) {
  const { bag } = useApply();
  const on = bag.includes(deviceId);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        aria-pressed={on}
        onClick={() => toggleDevice(deviceId)}
        className={`rounded-full px-5 py-2.5 text-sm font-extrabold transition active:scale-95 ${
          on ? "border-2 border-brand-line bg-surface text-brand-heading" : "bg-brand-red text-white shadow-lg shadow-brand-red/25 hover:bg-brand-red-dark"
        } ${className}`}
      >
        {on ? "Added ✓" : "Add to application"}
      </button>
      {on && (
        <Link
          href="/apply"
          className="pop rounded-full bg-brand-indigo px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-brand-indigo/25 transition hover:bg-brand-indigo-dark active:scale-95"
        >
          Complete application →
        </Link>
      )}
    </div>
  );
}

export function BagLink() {
  const { bag } = useApply();
  return (
    <Link href="/apply" className="text-sm font-bold text-brand-heading" aria-label={`My application, ${bag.length} devices`}>
      My application{bag.length > 0 && <span className="ml-1 rounded-full bg-brand-indigo px-2 py-0.5 text-xs text-white">{bag.length}</span>}
    </Link>
  );
}

const HIDE_ON = ["/apply", "/signup", "/login", "/portal", "/account"];

/** Floating prompt on every public page once a device has been added: the way to finish the application. */
export function CompleteApplicationBar() {
  const { bag } = useApply();
  const path = usePathname();
  if (bag.length === 0 || HIDE_ON.some((p) => path === p || path.startsWith(`${p}/`))) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="pop pointer-events-auto flex items-center gap-4 rounded-full border border-white/10 bg-brand-indigo-dark py-2 pl-5 pr-2 text-white shadow-2xl shadow-brand-indigo/30">
        <span className="text-sm font-bold">
          {bag.length} {bag.length === 1 ? "device" : "devices"} in your application
        </span>
        <Link href="/apply" className="rounded-full bg-brand-red px-5 py-2 text-sm font-extrabold text-white transition hover:bg-brand-red-dark active:scale-95">
          Complete application →
        </Link>
      </div>
    </div>
  );
}

/** On the account page: a device chosen but not yet sent is easy to pick up again. */
export function ContinueApplication() {
  const { bag } = useApply();
  if (bag.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-brand-teal bg-brand-teal-tint p-5">
      <div>
        <b className="text-brand-ink">Your application is not sent yet</b>
        <p className="text-sm text-brand-body">
          {bag.length} {bag.length === 1 ? "device is" : "devices are"} waiting. Finish your details and send it to LOTUS Bank.
        </p>
      </div>
      <Link href="/apply" className="rounded-full bg-brand-teal px-5 py-2.5 font-extrabold text-white transition hover:opacity-90 active:scale-95">
        Complete application →
      </Link>
    </div>
  );
}
