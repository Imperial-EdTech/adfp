"use client";

import { formatNaira, REPAYMENT_PERIODS } from "@/domain/pricing";
import { updateApply, useApply } from "@/lib/apply-store";

/** Choose how long to pay over. The choice carries through to the application. */
export function PayPlan({ monthly, fullPrice }: { monthly: Record<12 | 18 | 24, number>; fullPrice: number }) {
  const { months } = useApply();
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-brand-line bg-brand-soft p-5">
      <h2 id="pay" className="font-extrabold text-brand-ink">How you pay</h2>
      <div role="radiogroup" aria-labelledby="pay" className="grid grid-cols-3 gap-2">
        {REPAYMENT_PERIODS.map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={months === m}
            onClick={() => updateApply({ months: m })}
            className={`rounded-2xl border-2 px-2 py-3 text-center transition ${months === m ? "border-brand-indigo bg-brand-indigo text-white" : "border-brand-line bg-surface text-brand-ink hover:border-brand-indigo"}`}
          >
            <b className="block text-sm">{m} months</b>
            <span className="text-xs">{formatNaira(monthly[m])}/mo</span>
          </button>
        ))}
      </div>
      <p aria-live="polite">
        <span className="text-4xl font-extrabold text-brand-heading">{formatNaira(monthly[months])}</span>
        <span className="text-brand-muted"> a month</span>
      </p>
      {fullPrice > 0 && (
        <p className="text-sm text-brand-body">
          Full price of the device: <b className="text-brand-ink">{formatNaira(fullPrice)}</b>
        </p>
      )}
    </div>
  );
}
