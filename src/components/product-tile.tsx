import Link from "next/link";
import { type Device, monthlyByPeriod } from "@/domain/device";
import { formatNaira } from "@/domain/pricing";
import { DeviceImage } from "@/components/device-image";
import { HeartButton } from "@/components/heart-button";
import { AddToApplicationButton } from "@/components/bag";

/** Compact store tile for the home page: photo, badge, name, price and one action. */
export function ProductTile({ device, badge }: { device: Device; badge?: { text: string; color: string } }) {
  const monthly = monthlyByPeriod(device);
  const href = `/devices/${device.id}`;
  const { priceNaira, wasPriceNaira } = device.price;
  const b = badge ?? (device.flag ? { text: device.flag, color: device.flagColor ?? "var(--color-brand-indigo)" } : null);
  return (
    <article className="lift card-soft flex flex-col overflow-hidden rounded-2xl border border-brand-line bg-surface">
      <div className="relative">
        <Link href={href} aria-label={`View ${device.name}`} className="zoom-img block overflow-hidden">
          <DeviceImage device={device} heightClass="h-48" />
        </Link>
        {b && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-extrabold text-white" style={{ background: b.color }}>
            {b.text}
          </span>
        )}
        <HeartButton deviceId={device.id} name={device.name} className="absolute right-3 top-3 !h-9 !w-9" />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-extrabold text-brand-ink">
          <Link href={href}>{device.name}</Link>
        </h3>
        <p className="text-xs text-brand-muted">{device.categoryLabel}</p>
        {monthly ? (
          <p className="mt-1">
            <span className="text-xl font-extrabold text-brand-heading">{formatNaira(monthly[24])}</span>
            <span className="text-xs font-semibold text-brand-muted"> /month</span>
            {priceNaira > 0 && (
              <span className="ml-2 text-xs text-brand-muted">
                {wasPriceNaira && wasPriceNaira > priceNaira && <s className="mr-1">{formatNaira(wasPriceNaira)}</s>}
                {formatNaira(priceNaira)}
              </span>
            )}
          </p>
        ) : (
          <p className="mt-1 text-sm font-bold text-brand-body">{device.price.availabilityNote ?? "Price coming soon"}</p>
        )}
        <div className="mt-auto pt-3">
          {monthly && device.price.stock === "in_stock" ? (
            <AddToApplicationButton deviceId={device.id} className="w-full" fill />
          ) : (
            <Link href={href} className="btn btn-indigo block rounded-full bg-brand-indigo px-5 py-2.5 text-center text-sm font-extrabold text-white hover:bg-brand-indigo-dark">
              View device
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
