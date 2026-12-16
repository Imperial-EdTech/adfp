"use client";

import { AddToApplicationButton } from "@/components/bag";
import { DeviceCard } from "@/components/device-card";
import { ButtonLink } from "@/components/page-parts";
import { canApplyFor } from "@/domain/application";
import type { Device } from "@/domain/device";
import { useWishlist } from "@/lib/wishlist-store";

export function WishlistView({ devices }: { devices: Device[] }) {
  const ids = useWishlist();
  const saved = ids.map((id) => devices.find((d) => d.id === id)).filter((d): d is Device => Boolean(d));

  if (saved.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-brand-line bg-surface p-12 text-center">
        <h2 className="text-xl font-extrabold text-brand-ink">Nothing saved yet</h2>
        <p className="text-brand-body">Tap the heart on a device to keep it here.</p>
        <ButtonLink href="/devices">Browse devices</ButtonLink>
      </div>
    );
  }
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {saved.map((d) => (
        <div key={d.id} className="flex flex-col gap-3">
          <DeviceCard device={d} />
          {canApplyFor(d) && <AddToApplicationButton deviceId={d.id} />}
        </div>
      ))}
    </div>
  );
}
