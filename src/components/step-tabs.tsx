"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HOME_STEPS } from "@/content/site";

const PICTURES = [
  { file: "man.webp", alt: "A man working on a laptop", cover: true },
  { file: "rev-orion.webp", alt: "A Rev Orion laptop", cover: false },
  { file: "teacher.webp", alt: "A teacher in front of her class", cover: true },
  { file: "child.webp", alt: "A child using a tablet", cover: true },
];

/** The four steps, one at a time. They move on by themselves and wait while someone is reading or using them. */
export function StepTabs() {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const step = HOME_STEPS[index];
  const picture = PICTURES[index];
  const n = HOME_STEPS.length;
  const accent = { "--accent": step.fg } as React.CSSProperties;

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % n), 4500);
    return () => clearTimeout(id);
  }, [index, held, n]);

  return (
    <div className="mt-8" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="grid overflow-hidden rounded-3xl border border-brand-line bg-surface md:grid-cols-2">
        <div key={step.n} className="rise flex flex-col items-start gap-4 p-7 sm:p-10" aria-live={held ? "polite" : "off"}>
          <span className="accent-text text-7xl font-extrabold leading-none" style={accent}>{index + 1}</span>
          <h3 className="text-2xl font-extrabold text-brand-ink">{step.title}</h3>
          <p className="text-lg text-brand-body">{step.body}</p>
          <span className="accent-text rounded-full bg-brand-soft px-4 py-2 text-sm font-extrabold" style={accent}>{step.note}</span>
          <div className="mt-2 flex gap-3">
            <button type="button" onClick={() => setIndex((index + n - 1) % n)} aria-label="Previous step" className="h-11 w-11 rounded-full border-2 border-brand-line font-extrabold text-brand-heading">←</button>
            <button type="button" onClick={() => setIndex((index + 1) % n)} className="btn btn-indigo rounded-full bg-brand-indigo px-6 text-sm font-extrabold text-white">Next step →</button>
          </div>
        </div>
        <div className="relative min-h-80 bg-brand-soft">
          <Image src={`/images/${picture.file}`} alt={picture.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className={picture.cover ? "object-cover" : "object-contain p-8"} />
        </div>
      </div>
    </div>
  );
}
