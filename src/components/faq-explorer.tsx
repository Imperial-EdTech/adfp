"use client";

import { useState } from "react";
import { FaqList } from "@/components/page-parts";
import { FAQ, FAQ_TOPICS } from "@/content/site";

/** The FAQ page's search box and topic filter. */
export function FaqExplorer() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string>("All");
  const words = query.trim().toLowerCase();
  // A search looks across every topic, so an answer is never hidden by the chosen chip.
  const items = FAQ.filter((f) =>
    words ? `${f.q} ${f.a}`.toLowerCase().includes(words) : topic === "All" || f.topic === topic,
  );

  return (
    <div className="flex flex-col gap-5">
      <label className="flex flex-col gap-2 font-extrabold text-brand-ink">
        Search the questions
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try “warranty” or “pay”"
          className="rounded-full border-2 border-brand-line bg-surface px-5 py-3 font-medium"
        />
      </label>
      <div role="group" aria-label="Topics" className="flex flex-wrap gap-2">
        {["All", ...FAQ_TOPICS].map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={!words && topic === t}
            onClick={() => {
              setTopic(t);
              setQuery("");
            }}
            className="rounded-full border-2 border-brand-line px-4 py-2 text-sm font-extrabold text-brand-body transition hover:border-brand-teal aria-pressed:border-brand-indigo aria-pressed:bg-brand-indigo aria-pressed:text-white"
          >
            {t}
          </button>
        ))}
      </div>
      <p role="status" className="text-sm text-brand-muted">
        {items.length === 0 ? "No questions match. Try another word, or contact us below." : `${items.length} questions`}
      </p>
      <FaqList items={items} />
    </div>
  );
}
