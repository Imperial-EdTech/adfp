import type { Metadata } from "next";
import { PageHead } from "@/components/page-parts";
import { WishlistView } from "@/components/wishlist";
import { listDevices } from "@/server/services/catalogue";

export const metadata: Metadata = { title: "Wishlist | ADFP", robots: { index: false } };

export default async function WishlistPage() {
  const devices = await listDevices();
  return (
    <main className="flex-1">
      <PageHead kicker="Saved" title="Your wishlist" intro="Saved on this phone or computer." />
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <WishlistView devices={devices} />
      </div>
    </main>
  );
}
