"use client";

import { useState } from "react";

type Row = { label: string; value: string };

export function DeviceTabs({ specs, support }: { specs: Row[]; support: Row[] }) {
  const tabs = [
    { label: "Specifications", rows: specs },
    { label: "Warranty and support", rows: support },
  ];
  const [at, setAt] = useState(0);
  return (
    <section aria-label="Device details" className="mt-10">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={at === i}
            onClick={() => setAt(i)}
            className={`rounded-full border-2 px-5 py-2.5 text-sm font-extrabold transition ${at === i ? "border-brand-indigo bg-brand-indigo text-white" : "border-brand-line text-brand-body hover:border-brand-indigo"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <dl key={at} className="rise mt-4 divide-y divide-brand-line rounded-3xl border border-brand-line bg-surface px-5">
        {tabs[at].rows.map((r) => (
          <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-3">
            <dt className="text-sm font-bold text-brand-muted">{r.label}</dt>
            <dd className="sm:col-span-2">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
