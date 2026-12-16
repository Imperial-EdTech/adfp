"use client";

import Image from "next/image";
import { useState } from "react";
import { HOME_STEPS } from "@/content/site";

const PICTURES = [
  { file: "man.webp", alt: "A man working on a laptop", cover: true },
  { file: "rev-orion.webp", alt: "A Rev Orion laptop", cover: false },
  { file: "teacher.webp", alt: "A teacher in front of her class", cover: true },
  { file: "child.webp", alt: "A child using a tablet", cover: true },
];

/** The four steps, one at a time. */
export function StepTabs() {
  const [index, setIndex] = useState(0);
  const step = HOME_STEPS[index];
  const picture = PICTURES[index];
  const n = HOME_STEPS.length;
  const accent = { "--accent": step.fg } as React.CSSProperties;

  return (
    <div className="mt-8">
      <div role="group" aria-label="Steps" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {HOME_STEPS.map((s, i) => (
          <button
            key={s.n}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="rounded-2xl border-2 border-brand-line p-4 text-left text-brand-body transition hover:border-brand-indigo aria-pressed:border-brand-indigo aria-pressed:bg-brand-indigo aria-pressed:text-white"
          >
            <span className="block text-xs font-extrabold uppercase tracking-wide">Step {i + 1}</span>
            <span className="mt-1 block font-extrabold">{s.title}</span>
          </button>
        ))}
      </div>
      <div aria-hidden className="my-4 h-1.5 rounded-full bg-brand-line">
        <div className="h-full rounded-full bg-brand-teal-bright transition-all duration-500" style={{ width: `${((index + 1) / n) * 100}%` }} />
      </div>
      <div className="grid overflow-hidden rounded-3xl border border-brand-line bg-surface md:grid-cols-2">
        <div key={step.n} className="rise flex flex-col items-start gap-4 p-7 sm:p-10" aria-live="polite">
          <span className="accent-text text-7xl font-extrabold leading-none" style={accent}>{index + 1}</span>
          <h3 className="text-2xl font-extrabold text-brand-ink">{step.title}</h3>
          <p className="text-lg text-brand-body">{step.body}</p>
          <span className="accent-text rounded-full bg-brand-soft px-4 py-2 text-sm font-extrabold" style={accent}>{step.note}</span>
          <div className="mt-2 flex gap-3">
            <button type="button" onClick={() => setIndex((index + n - 1) % n)} aria-label="Previous step" className="h-11 w-11 rounded-full border-2 border-brand-line font-extrabold text-brand-heading">←</button>
            <button type="button" onClick={() => setIndex((index + 1) % n)} className="btn btn-indigo rounded-full bg-brand-indigo px-6 text-sm font-extrabold text-white">Next step →</button>
          </div>
        </div>
        <div className="relative min-h-80 bg-white">
          <Image src={`/images/${picture.file}`} alt={picture.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className={picture.cover ? "object-cover" : "object-contain p-8"} />
        </div>
      </div>
    </div>
  );
}
