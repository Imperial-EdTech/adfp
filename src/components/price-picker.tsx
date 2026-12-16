"use client";

import Link from "next/link";
import { useState } from "react";
import { formatNaira } from "@/domain/pricing";

export type PickerDevice = { id: string; name: string; monthly: Record<number, number> };

/** "What would I pay?": choose a device and a period, see the monthly amount. */
export function PricePicker({ devices }: { devices: PickerDevice[] }) {
  const [id, setId] = useState(devices[0].id);
  const device = devices.find((d) => d.id === id) ?? devices[0];
  const periods = Object.keys(device.monthly).map(Number).sort((a, b) => a - b);
  const [months, setMonths] = useState(24);
  const period = periods.includes(months) ? months : periods[periods.length - 1];

  return (
    <div className="card-soft grid gap-8 rounded-3xl border border-brand-line bg-surface p-6 sm:p-8 md:grid-cols-[1.3fr_1fr]">
      <div className="flex flex-col gap-6">
        <label className="flex flex-col gap-2 font-extrabold text-brand-ink">
          Choose a device
          <select value={device.id} onChange={(e) => setId(e.target.value)} className="rounded-xl border-2 border-brand-line bg-surface px-4 py-3 font-semibold">
            {devices.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend className="mb-2 font-extrabold text-brand-ink">Pay over</legend>
          <div className="flex flex-wrap gap-2">
            {periods.map((p) => (
              <label key={p} className="cursor-pointer rounded-full border-2 border-brand-line px-5 py-2 font-bold text-brand-body transition has-checked:border-brand-indigo has-checked:bg-brand-indigo has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-brand-teal-bright">
                <input type="radio" name="months" className="sr-only" checked={p === period} onChange={() => setMonths(p)} />
                {p} months
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="flex flex-col justify-center gap-2 rounded-2xl bg-brand-lilac-tint p-6" aria-live="polite">
        <span className="text-sm font-bold uppercase tracking-wide text-brand-muted">About</span>
        <span key={`${device.id}-${period}`} className="rise text-4xl font-extrabold text-brand-heading">
          {formatNaira(device.monthly[period])}
        </span>
        <span className="text-brand-body">a month for {period} months</span>
        <Link href={`/devices/${device.id}`} className="btn btn-indigo mt-3 rounded-full bg-brand-indigo px-5 py-3 text-center font-extrabold text-white">
          View this device
        </Link>
      </div>
    </div>
  );
}
