"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/page-parts";

const ROLES = [
  { tab: "I run an organisation", title: "Free to join", body: "Register once. We agree how repayments work, then give you a sign-up code.", cta: "Register →", href: "/organisations", points: ["Your own sign-up code", "Repayment by payroll or HR app", "Monthly sign-up reports"] },
  { tab: "I want to be a Champion", title: "Become a Champion", body: "Help your people sign up. Earn a reward for every funded device.", cta: "Become a Champion →", href: "/champions", points: ["Help colleagues and friends apply", "A reward for every funded device", "[Reward amount and terms]"] },
];

/** Organisations and Champions share one section: the visitor picks which they are. */
export function JoinTabs() {
  const [index, setIndex] = useState(0);
  const role = ROLES[index];
  return (
    <>
      <div role="group" aria-label="How would you like to help?" className="mb-4 flex flex-wrap gap-2">
        {ROLES.map((r, i) => (
          <button key={r.tab} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className="rounded-full border-2 border-brand-line px-5 py-2.5 text-sm font-extrabold text-brand-body aria-pressed:border-brand-indigo aria-pressed:bg-brand-indigo aria-pressed:text-white">
            {r.tab}
          </button>
        ))}
      </div>
      <div className="grid items-center gap-8 rounded-3xl border border-brand-line bg-surface p-7 sm:p-9 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h3 className="text-2xl font-extrabold text-brand-ink">{role.title}</h3>
          <p className="mt-2 mb-5 text-brand-body">{role.body}</p>
          <ButtonLink href={role.href}>{role.cta}</ButtonLink>
        </div>
        <ul className="flex flex-col gap-3">
          {role.points.map((p) => (
            <li key={p} className="rounded-2xl bg-brand-soft px-5 py-4 font-extrabold text-brand-ink">✓ {p}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
