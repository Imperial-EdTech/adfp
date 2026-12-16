"use client";

import { useMemo, useState } from "react";
import { DeviceCard } from "@/components/device-card";
import { DeviceImage } from "@/components/device-image";
import { PageHead } from "@/components/page-parts";
import { Reveal } from "@/components/reveal";
import { type Device, type DeviceCategory, monthlyByPeriod } from "@/domain/device";

const CATEGORIES: { id: DeviceCategory | "all"; label: string }[] = [
  { id: "all", label: "All devices" },
  { id: "laptop", label: "Laptops" },
  { id: "phone", label: "Phones" },
  { id: "tablet", label: "Tablets" },
  { id: "business", label: "Mini PCs" },
];

const BUDGETS = [
  { id: "any", label: "Any budget", test: () => true },
  { id: "low", label: "Under ₦10,000", test: (m: number) => m < 10_000 },
  { id: "mid", label: "₦10,000 to ₦20,000", test: (m: number) => m >= 10_000 && m <= 20_000 },
  { id: "high", label: "Over ₦20,000", test: (m: number) => m > 20_000 },
] as const;

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "low", label: "Monthly price: low to high" },
  { id: "high", label: "Monthly price: high to low" },
  { id: "name", label: "Name: A to Z" },
] as const;

const monthly24 = (d: Device) => monthlyByPeriod(d)?.[24] ?? null;

function matchesSearch(d: Device, q: string): boolean {
  if (!q) return true;
  const hay = [d.name, d.shortDescription, d.categoryLabel, d.flag ?? "", ...d.goodFor, ...d.specs.map((s) => s.value)]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

export function DeviceBrowser({ devices }: { devices: Device[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<DeviceCategory | "all">("all");
  const [budget, setBudget] = useState<(typeof BUDGETS)[number]["id"]>("any");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("featured");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: devices.length };
    for (const d of devices) c[d.category] = (c[d.category] ?? 0) + 1;
    return c;
  }, [devices]);

  const shown = useMemo(() => {
    const test = BUDGETS.find((b) => b.id === budget)!.test;
    const list = devices.filter((d) => {
      if (category !== "all" && d.category !== category) return false;
      if (inStockOnly && d.price.stock !== "in_stock") return false;
      if (budget !== "any") {
        const m = monthly24(d);
        if (m === null || !test(m)) return false;
      }
      return matchesSearch(d, query.trim());
    });
    if (sort === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "low" || sort === "high") {
      const dir = sort === "low" ? 1 : -1;
      // Unpriced devices go last either way.
      return [...list].sort((a, b) => {
        const x = monthly24(a), y = monthly24(b);
        if (x === null && y === null) return 0;
        if (x === null) return 1;
        if (y === null) return -1;
        return (x - y) * dir;
      });
    }
    return list;
  }, [devices, category, inStockOnly, budget, query, sort]);

  const reset = () => {
    setQuery("");
    setCategory("all");
    setBudget("any");
    setInStockOnly(false);
  };

  const chip = (on: boolean) =>
    `rounded-full border-2 px-4 py-2.5 text-sm font-extrabold transition active:scale-95 ${
      on ? "border-brand-indigo bg-brand-indigo text-white" : "border-brand-line bg-surface text-brand-body hover:border-brand-indigo"
    }`;

  return (
    <>
      <PageHead
        kicker="Shop"
        title="Find your device."
        intro="Set up by IET before it reaches you. Pay monthly."
        aside={
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: laptop, 4G, teaching"
            aria-label="Search devices"
            className="w-full rounded-full border-2 border-brand-line bg-surface px-6 py-3.5 text-base lg:w-[26rem]"
          />
        }
      />
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-8">
        <div role="group" aria-label="Category" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.filter((c) => c.id === "all" || counts[c.id]).map((c) => {
            const picture = c.id === "all" ? devices[0] : devices.find((d) => d.category === c.id);
            const on = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setCategory(c.id)}
                className={`lift rounded-3xl border-2 p-3 text-center transition ${on ? "border-brand-indigo bg-brand-indigo text-white" : "border-brand-line bg-surface text-brand-ink"}`}
              >
                {picture && (
                  <span aria-hidden className="block overflow-hidden rounded-2xl bg-white">
                    <DeviceImage device={{ ...picture, name: "", tintColor: "#ffffff" }} heightClass="h-24" />
                  </span>
                )}
                <span className="mt-2 block text-sm font-extrabold">
                  {c.label} ({counts[c.id]})
                </span>
              </button>
            );
          })}
        </div>

        <div className="my-6 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Monthly budget" className="flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <button key={b.id} type="button" aria-pressed={budget === b.id} onClick={() => setBudget(b.id)} className={chip(budget === b.id)}>
                {b.label}
              </button>
            ))}
            <button type="button" aria-pressed={inStockOnly} onClick={() => setInStockOnly((v) => !v)} className={chip(inStockOnly)}>
              In stock only
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-sm font-bold text-brand-body" aria-live="polite">
              {shown.length} {shown.length === 1 ? "device" : "devices"}
              {query.trim() && <> for “{query.trim()}”</>}
            </p>
            <label className="flex items-center gap-2 text-sm font-bold text-brand-body">
              Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-xl border-2 border-brand-line bg-surface px-3 py-2 font-normal">
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <section aria-label="Devices">
          {shown.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-brand-line bg-surface p-10 text-center">
              <h2 className="text-xl font-extrabold text-brand-ink">No devices match</h2>
              <p className="mt-2 text-brand-body">Try a different search or clear the filters.</p>
              <button type="button" onClick={reset} className="mt-4 rounded-full bg-brand-indigo px-6 py-3 font-extrabold text-white">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((d, i) => (
                <Reveal key={d.id} delay={(i % 3) * 70}>
                  <DeviceCard device={d} />
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
