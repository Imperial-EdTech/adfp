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

/** The hero: devices slide through one stage, with the headline underneath. */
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
    <div className="flex flex-col items-center gap-7">
      {/* The stage stays white in both themes, so every product photo sits cleanly on it. */}
      <div className="pop relative h-80 w-full overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-brand-indigo/20 sm:h-[34rem]">
        {DEVICES.map((d, i) => (
          <div
            key={d.file}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-all duration-700 ease-out motion-reduce:transition-none ${
              i === index ? "translate-x-0 opacity-100" : i === (index + n - 1) % n ? "-translate-x-full opacity-0" : "translate-x-full opacity-0"
            }`}
          >
            <div className="float absolute inset-[6%]">
              <Image src={`/images/${d.file}`} alt={d.name} fill priority={i === 0} sizes="(min-width: 1152px) 1100px, 100vw" className="object-contain" />
            </div>
          </div>
        ))}
        <span className="absolute bottom-5 left-5 rounded-full bg-brand-indigo px-5 py-2.5 font-extrabold text-white">{DEVICES[index].kind}</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause the devices" : "Play the devices"}
          className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#ece9f3] bg-white font-extrabold text-brand-indigo-dark motion-reduce:hidden"
        >
          <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
        </button>
      </div>

      <h1 className="text-center text-4xl font-extrabold tracking-tight text-brand-heading sm:text-6xl">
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
          Pay <span className="text-brand-red-ink">small-small</span>.
        </span>
      </h1>
      {children}
    </div>
  );
}
