import Link from "next/link";
import { type Device, type StockStatus, monthlyByPeriod } from "@/domain/device";
import { formatNaira } from "@/domain/pricing";
import { DeviceImage } from "@/components/device-image";

const STOCK_BADGE: Record<StockStatus, { label: string; className: string }> = {
  in_stock: { label: "In stock", className: "bg-brand-teal-tint text-brand-teal-ink" },
  out_of_stock: { label: "Out of stock", className: "bg-brand-line text-brand-muted" },
  coming_soon: { label: "Coming soon", className: "bg-brand-sand text-brand-ink" },
};

export function StockBadge({ stock }: { stock: StockStatus }) {
  const b = STOCK_BADGE[stock];
  return <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${b.className}`}>{b.label}</span>;
}

/** Store-style product card: photo, name, price, stock and one clear action, "View device". */
export function DeviceCard({ device }: { device: Device }) {
  const monthly = monthlyByPeriod(device);
  const highlights = device.specs.slice(0, 3).map((s) => s.value);
  const href = `/devices/${device.id}`;
  return (
    <article className="group lift card-soft flex flex-col overflow-hidden rounded-3xl border border-brand-line bg-surface">
      <Link href={href} aria-label={`View ${device.name}`} className="zoom-img relative block overflow-hidden">
        <DeviceImage device={device} heightClass="h-48" />
        <span className="absolute right-3 top-3">
          <StockBadge stock={device.price.stock} />
        </span>
        {device.flag && (
          <span
            className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-extrabold text-white"
            style={{ background: device.flagColor ?? "var(--color-brand-indigo)" }}
          >
            {device.flag}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-brand-muted">{device.categoryLabel}</p>
        <h2 className="text-lg font-extrabold text-brand-ink">
          <Link href={href}>{device.name}</Link>
        </h2>
        {highlights.length > 0 && <p className="line-clamp-2 text-sm text-brand-body">{highlights.join(" · ")}</p>}
        <div className="mt-auto pt-4">
          {monthly ? (
            <>
              {device.price.priceNaira > 0 && (
                <p className="flex items-baseline justify-between border-t border-brand-line pt-3 text-sm">
                  <span className="text-brand-muted">Full price</span>
                  <span className="font-bold text-brand-ink">
                    {device.price.wasPriceNaira && device.price.wasPriceNaira > device.price.priceNaira && (
                      <s className="mr-1.5 font-medium text-brand-muted">{formatNaira(device.price.wasPriceNaira)}</s>
                    )}
                    {formatNaira(device.price.priceNaira)}
                  </span>
                </p>
              )}
              <div className="mt-2 rounded-2xl bg-brand-lilac-tint px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-heading/70">Or pay monthly</p>
                <p className="text-2xl font-extrabold text-brand-heading">
                  {formatNaira(monthly[24])}
                  <span className="text-sm font-semibold text-brand-muted"> /month</span>
                </p>
                <p className="text-xs text-brand-muted">for 24 months</p>
              </div>
            </>
          ) : (
            <p className="text-sm font-bold text-brand-body">{device.price.availabilityNote ?? "Price coming soon"}</p>
          )}
          <Link
            href={href}
            className="btn btn-indigo mt-4 block rounded-full bg-brand-indigo px-5 py-2.5 text-center text-sm font-extrabold text-white hover:bg-brand-indigo-dark active:scale-95"
          >
            View device
          </Link>
        </div>
      </div>
    </article>
  );
}
