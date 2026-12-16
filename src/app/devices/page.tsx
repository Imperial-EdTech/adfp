import type { Metadata } from "next";
import { DeviceBrowser } from "@/components/device-browser";
import { listDevices } from "@/server/services/catalogue";

export const metadata: Metadata = { title: "Devices | ADFP" };

export default async function DevicesPage() {
  const devices = await listDevices();
  return (
    <main className="flex-1">
      <DeviceBrowser devices={devices} />
    </main>
  );
}
