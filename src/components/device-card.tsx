import Link from "next/link";
import { type Device, type StockStatus, monthlyByPeriod } from "@/domain/device";
import { formatNaira } from "@/domain/pricing";
import { DeviceImage } from "@/components/device-image";
import { HeartButton } from "@/components/heart-button";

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
export function DeviceCard({ device, featured = false }: { device: Device; featured?: boolean }) {
  const monthly = monthlyByPeriod(device);
  const href = `/devices/${device.id}`;
  return (
    <article className={`group ${featured ? "showpiece h-full" : "lift"} card-soft flex flex-col overflow-hidden rounded-3xl border border-brand-line bg-surface`}>
      <div className="relative">
        <Link href={href} aria-label={`View ${device.name}`} className="zoom-img block overflow-hidden">
          <DeviceImage device={device} heightClass={featured ? "h-80" : "h-60"} />
        </Link>
        {device.flag && (
          <span
            className="pointer-events-none absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-extrabold text-white"
            style={{ background: device.flagColor ?? "var(--color-brand-indigo)" }}
          >
            {device.flag}
          </span>
        )}
        <HeartButton deviceId={device.id} name={device.name} className="absolute right-3 top-3" />
      </div>
      <div className={`flex flex-1 flex-col gap-2 border-t border-brand-line ${featured ? "p-6" : "p-5"}`}>
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-muted">{device.categoryLabel}</p>
          <StockBadge stock={device.price.stock} />
        </div>
        <h2 className="text-xl font-extrabold text-brand-ink">
          <Link href={href}>{device.name}</Link>
        </h2>
        <p className="line-clamp-2 text-sm text-brand-body">{device.shortDescription}</p>
        <div className="mt-auto pt-4">
          {monthly ? (
            <>
              <p>
                <span className="text-3xl font-extrabold text-brand-heading">{formatNaira(monthly[24])}</span>
                <span className="text-sm font-semibold text-brand-muted"> /month for 24 months</span>
              </p>
              {device.price.priceNaira > 0 && (
                <p className="text-sm text-brand-muted">
                  or{" "}
                  {device.price.wasPriceNaira && device.price.wasPriceNaira > device.price.priceNaira && (
                    <s className="mr-1">{formatNaira(device.price.wasPriceNaira)}</s>
                  )}
                  <span className="font-bold text-brand-ink">{formatNaira(device.price.priceNaira)}</span> in full
                </p>
              )}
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
