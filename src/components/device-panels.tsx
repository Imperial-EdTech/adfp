import Image from "next/image";
import Link from "next/link";
import type { Device, DeviceCategory } from "@/domain/device";

const PANELS: { category: DeviceCategory; kind: string; file: string; width: number; height: number }[] = [
  { category: "laptop", kind: "Laptop", file: "aelia.webp", width: 1400, height: 933 },
  { category: "tablet", kind: "Tablet", file: "rev-tablet.webp", width: 601, height: 900 },
  { category: "phone", kind: "Smartphone", file: "phone1.webp", width: 530, height: 684 },
];

/** Three tall panels, no prices. The one you point at (or tab to) widens and names the device. */
export function DevicePanels({ devices }: { devices: Device[] }) {
  return (
    <ul className="panels">
      {PANELS.map((p) => {
        const device = devices.find((d) => d.category === p.category);
        return (
          <li key={p.category} className="panel">
            <Link href={device ? `/devices/${device.id}` : "/devices"} className="panel-link">
              <Image src={`/images/${p.file}`} alt="" width={p.width} height={p.height} sizes="(min-width: 768px) 50vw, 90vw" className="panel-photo" />
              <span className="absolute inset-x-6 bottom-6 flex flex-col gap-1 whitespace-nowrap">
                <b className="text-2xl font-extrabold text-brand-heading">{p.kind}</b>
                <span className="panel-more">
                  <span className="truncate text-sm text-brand-body">{device?.name}</span>
                  <span className="text-sm font-extrabold text-brand-heading">View →</span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
