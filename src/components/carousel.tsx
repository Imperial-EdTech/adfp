"use client";

import { Children, useEffect, useRef, useState } from "react";

const INTERVAL_MS = 4500;

/**
 * A swipeable row of slides with arrows. It moves on its own until the visitor pauses it, points at it
 * or focuses inside it, and never moves on its own for visitors who ask for reduced motion.
 */
export function Carousel({ label, children }: { label: string; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  function move(direction: 1 | -1) {
    const el = track.current;
    const slide = el?.firstElementChild as HTMLElement | null;
    if (!el || !slide) return;
    const step = slide.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (direction === 1 && atEnd) el.scrollTo({ left: 0 });
    else if (direction === -1 && atStart) el.scrollTo({ left: el.scrollWidth });
    else el.scrollBy({ left: direction * step });
  }

  useEffect(() => {
    if (paused || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => move(1), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, held]);

  const button = "flex h-11 w-11 items-center justify-center rounded-full border-2 border-brand-line bg-surface font-extrabold text-brand-heading transition hover:border-brand-teal active:scale-95";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={() => setPaused(true)}
    >
      <ul ref={track} className="snap-track flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-2 motion-reduce:scroll-auto">
        {Children.map(children, (child) => (
          <li className="flex w-[82%] flex-none snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">{child}</li>
        ))}
      </ul>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slides" : "Pause slides"} className={`${button} motion-reduce:hidden`}>
          <span aria-hidden>{paused ? "▶" : "❚❚"}</span>
        </button>
        <button type="button" onClick={() => move(-1)} aria-label="Previous slide" className={button}>
          <span aria-hidden>←</span>
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next slide" className={button}>
          <span aria-hidden>→</span>
        </button>
      </div>
    </div>
  );
}
