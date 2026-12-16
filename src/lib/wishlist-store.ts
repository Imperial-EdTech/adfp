"use client";

import { useSyncExternalStore } from "react";

/** Saved devices, kept in this browser only (localStorage), like the in-progress application. */
const KEY = "adfp-wishlist-v1";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(saved) ? saved.filter((x): x is string => typeof x === "string") : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function toggleSaved(id: string) {
  const current = read();
  cache = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Private mode or full storage: saved for this page view only.
  }
  listeners.forEach((l) => l());
}

export function useWishlist(): string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
