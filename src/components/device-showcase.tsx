"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const DEVICES = [
  { file: "aelia.webp", name: "Rev Aelia laptop", kind: "Laptop" },
  { file: "rev-tablet.webp", name: "Rev tablet", kind: "Tablet" },
  { file: "rev-orion.webp", name: "Rev Orion laptop", kind: "Laptop" },
  { file: "phone1.webp", name: "MobiWire smartphone", kind: "Smartphone" },
];

const PURPOSES = ["work", "business", "school", "learning"];

/** The hero: headline on the left, devices sliding through on the right. */
export function DeviceShowcase({ children }: { children: React.ReactNode }) {
  const [turn, setTurn] = useState(0);
  const [playing, setPlaying] = useState(true);
  const n = DEVICES.length;
  const index = turn % n;
  const word = turn % PURPOSES.length;

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTurn((t) => t + 1), 3200);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-7">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-brand-heading sm:text-6xl lg:text-5xl xl:text-6xl">
          <span className="sr-only">Get the device you need for work, business, school or learning. Pay small-small.</span>
          <span aria-hidden>
            Get the device you need for{" "}
            {/* Every word sits in the same cell, so the sentence holds still while only this one swipes up. */}
            <span className="-mb-[0.12em] inline-grid overflow-hidden pb-[0.12em] align-bottom text-brand-teal-ink">
              {PURPOSES.map((p, i) => (
                <span
                  key={p}
                  className={`col-start-1 row-start-1 text-left transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    i === word ? "translate-y-0 opacity-100" : i === (word + PURPOSES.length - 1) % PURPOSES.length ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
                  }`}
                >
                  {p}.
                </span>
              ))}
            </span>
            <br />
            Pay <span className="whitespace-nowrap text-brand-red-ink">small-small</span>.
          </span>
        </h1>
        {children}
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="pop relative h-80 w-full overflow-hidden sm:h-[27.5rem]">
          {DEVICES.map((d, i) => (
            <div
              key={d.file}
              aria-hidden={i !== index}
              className={`absolute inset-0 transition-all duration-700 ease-out motion-reduce:transition-none ${
                i === index ? "translate-x-0 opacity-100" : i === (index + n - 1) % n ? "-translate-x-full opacity-0" : "translate-x-full opacity-0"
              }`}
            >
              <div className="float absolute inset-[9%]">
                <Image src={`/images/${d.file}`} alt={d.name} fill priority={i === 0} sizes="(min-width: 1024px) 550px, 100vw" className="object-contain drop-shadow-xl" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-3">
          <span className="rounded-full border-2 border-brand-line px-5 py-2 font-extrabold text-brand-heading">{DEVICES[index].kind}</span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause the devices" : "Play the devices"}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-brand-line bg-surface font-extrabold text-brand-heading motion-reduce:hidden"
          >
            <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
