"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const DEVICES = [
  { file: "aelia.webp", name: "Rev Aelia 14″", kind: "Laptop" },
  { file: "rev-tablet.webp", name: "Rev Tab 10″", kind: "Tablet" },
  { file: "rev-orion.webp", name: "Rev Orion 12″", kind: "Laptop" },
  { file: "phone1.webp", name: "MobiWire H6033e", kind: "Smartphone" },
];

/** The hero's devices, one at a time: each slides in as the last slides out. */
export function DeviceShowcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const n = DEVICES.length;

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % n), 3200);
    return () => clearInterval(id);
  }, [playing, n]);

  return (
    <div className="flex flex-col gap-3">
      {/* The stage stays white in both themes, so every product photo sits cleanly on it. */}
      <div className="relative h-80 overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-brand-indigo/20 sm:h-[32rem]">
        {DEVICES.map((d, i) => (
          <figure
            key={d.file}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-all duration-700 ease-out motion-reduce:transition-none ${
              i === index ? "translate-x-0 scale-100 opacity-100" : i === (index + n - 1) % n ? "-translate-x-1/3 scale-90 opacity-0" : "translate-x-1/3 scale-90 opacity-0"
            }`}
          >
            <div className="float absolute inset-x-[7%] bottom-28 top-[7%]">
              <Image src={`/images/${d.file}`} alt={d.name} fill priority={i === 0} sizes="(min-width: 1024px) 45vw, 90vw" className="object-contain" />
            </div>
            <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl bg-brand-indigo px-5 py-4 text-white">
              <b>{d.name}</b>
              <span className="text-sm text-brand-lilac">{d.kind}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="flex items-center justify-center">
        {DEVICES.map((d, i) => (
          <button
            key={d.file}
            type="button"
            aria-label={`Show ${d.name}`}
            aria-current={i === index}
            onClick={() => {
              setIndex(i);
              setPlaying(false);
            }}
            className="flex h-11 w-11 items-center justify-center"
          >
            <span className={`h-2.5 rounded-full transition-all ${i === index ? "w-7 bg-brand-red" : "w-2.5 bg-brand-muted"}`} />
          </button>
        ))}
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause the devices" : "Play the devices"} className="ml-2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-brand-line bg-surface font-extrabold text-brand-heading motion-reduce:hidden">
          <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
        </button>
      </div>
    </div>
  );
}
