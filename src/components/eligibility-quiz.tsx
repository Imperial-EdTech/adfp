"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { joinWaitlistAction } from "@/app/eligibility/actions";
import { ButtonLink } from "@/components/page-parts";
import {
  answerLabel,
  evaluate,
  isComplete,
  LAUNCH_STATES,
  QUESTIONS,
  repaymentRoute,
  type Answers,
} from "@/domain/eligibility";
import { updateApply, useApply } from "@/lib/apply-store";

export function EligibilityQuiz() {
  const { answers, question } = useApply();
  const [done, setDone] = useState(false);

  if (done && isComplete(answers)) {
    return evaluate(answers) === "waitlist" ? (
      <Waitlist onRestart={() => { setDone(false); updateApply({ question: 0 }); }} />
    ) : (
      <Result answers={answers} onRestart={() => { setDone(false); updateApply({ answers: {}, question: 0 }); }} />
    );
  }

  const qi = Math.min(question, QUESTIONS.length - 1);
  const q = QUESTIONS[qi];
  const picked = answers[q.key];
  const answered = qi + (picked ? 1 : 0);

  return (
    <div className="card-soft overflow-hidden rounded-[2rem] border border-brand-line bg-surface md:grid md:grid-cols-[minmax(0,420px)_1fr]">
      <div className="relative hidden min-h-[30rem] overflow-hidden bg-brand-teal-tint md:block">
        {QUESTIONS.map((x, i) => (
          <Image
            key={x.key}
            src={`/images/${x.photo}.webp`}
            alt=""
            fill
            sizes="420px"
            priority={i === 0}
            className={`object-cover transition duration-700 motion-reduce:transition-none ${i === qi ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
          />
        ))}
        <p className="absolute inset-x-4 bottom-4 rounded-2xl bg-brand-indigo p-4 font-extrabold text-white">{q.caption}</p>
      </div>
      <div className="flex flex-col gap-5 p-6 sm:p-10">
        <div>
          <div
            role="progressbar"
            aria-valuenow={answered}
            aria-valuemin={0}
            aria-valuemax={QUESTIONS.length}
            aria-label="Progress"
            className="flex gap-2"
          >
            {QUESTIONS.map((x, i) => (
              <span key={x.key} className={`h-2 flex-1 rounded-full transition-colors duration-500 ${i < answered ? "bg-brand-teal" : "bg-brand-line"}`} />
            ))}
          </div>
          <p className="mt-3 text-sm font-extrabold uppercase tracking-wide text-brand-muted">
            Question {qi + 1} of {QUESTIONS.length}
          </p>
        </div>
        <div key={qi} className="rise flex flex-col gap-5">
        <h2 id="q" className="text-2xl font-extrabold text-brand-ink">
          {q.text}
        </h2>
        <p className="text-sm text-brand-muted md:hidden">{q.caption}</p>
        <div role="radiogroup" aria-labelledby="q" className="grid gap-3 sm:grid-cols-2">
          {q.options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={picked === o.value}
              onClick={() => updateApply((s) => ({ answers: { ...s.answers, [q.key]: o.value } }))}
              className={`rounded-2xl border-2 px-4 py-3 text-left font-bold transition active:scale-[0.98] ${
                picked === o.value ? "border-brand-teal bg-brand-teal-tint text-brand-ink" : "border-brand-line hover:border-brand-indigo"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        </div>
        <div className="mt-2 flex items-center justify-between">
          {qi === 0 ? (
            <Link href="/" className="font-extrabold text-brand-heading">
              ← Back to home
            </Link>
          ) : (
            <button type="button" onClick={() => updateApply({ question: qi - 1 })} className="font-extrabold text-brand-heading">
              ← Back
            </button>
          )}
          <button
            type="button"
            disabled={!picked}
            onClick={() => (qi === QUESTIONS.length - 1 ? setDone(true) : updateApply({ question: qi + 1 }))}
            className="rounded-full bg-brand-red px-6 py-3 font-extrabold text-white transition hover:bg-brand-red-dark active:scale-95 disabled:opacity-40"
          >
            {qi === QUESTIONS.length - 1 ? "See my result →" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Result({ answers, onRestart }: { answers: Answers; onRestart: () => void }) {
  const route = repaymentRoute(answers);
  const rows = [
    ["You earn from", answerLabel("earn", answers.earn)],
    ["You work in", answerLabel("work", answers.work)],
    ["Repayment", route === "salary_deduction" ? "Monthly deduction from your salary" : "LOTUS Bank direct debit"],
    ["State", answerLabel("state", answers.state)],
  ];
  return (
    <div className="pop rounded-3xl bg-surface p-6 sm:p-10">
      <span className="rounded-full bg-brand-teal-tint px-3 py-1 text-sm font-extrabold text-brand-teal-ink">✓ You may qualify</span>
      <h2 className="mt-4 text-3xl font-extrabold text-brand-ink">Good news. There’s a way for you to get a device.</h2>
      <dl className="mt-6 divide-y divide-brand-line">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-3">
            <dt className="text-brand-muted">{k}</dt>
            <dd className="text-right font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-brand-muted">
        This is a guide, not a credit decision. LOTUS Bank makes the final decision after you apply.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href="/devices">Choose my device →</ButtonLink>
        <button type="button" onClick={onRestart} className="rounded-full border-2 border-brand-line px-6 py-3 font-extrabold text-brand-heading">
          Start again
        </button>
      </div>
    </div>
  );
}

function Waitlist({ onRestart }: { onRestart: () => void }) {
  const [state, setState] = useState<"idle" | "sent" | "error">("idle");
  const [pending, start] = useTransition();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    start(async () => {
      const res = await joinWaitlistAction({
        name: String(f.get("name") ?? ""),
        phone: String(f.get("phone") ?? ""),
        state: String(f.get("state") ?? ""),
      });
      setState(res.ok ? "sent" : "error");
    });
  }

  return (
    <div className="rounded-3xl bg-surface p-6 sm:p-10">
      <span className="rounded-full bg-brand-sand px-3 py-1 text-sm font-extrabold text-brand-ink">Coming to your state</span>
      <h2 className="mt-4 text-3xl font-extrabold text-brand-ink">ADFP isn’t in your state yet, but it’s coming.</h2>
      <p className="mt-3 max-w-xl text-brand-body">
        We’re launching in {LAUNCH_STATES.slice(0, -1).join(", ")} and {LAUNCH_STATES.at(-1)} first. Leave your number
        and we’ll text you as soon as it opens near you.
      </p>
      {state === "sent" ? (
        <p role="status" className="mt-6 rounded-2xl bg-brand-teal-tint p-4 font-bold text-brand-ink">
          Thanks. We’ll text you when ADFP opens in your state.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-6 flex max-w-md flex-col gap-4">
          {[
            ["name", "Your name", "text", "name"],
            ["phone", "Phone number", "tel", "tel"],
            ["state", "Your state", "text", "address-level1"],
          ].map(([name, label, type, auto]) => (
            <label key={name} className="flex flex-col gap-1 text-sm font-bold">
              {label}
              <input name={name} type={type} autoComplete={auto} required className="rounded-xl border-2 border-brand-line px-3 py-2 font-normal" />
            </label>
          ))}
          {state === "error" && (
            <p role="alert" className="text-sm font-bold text-brand-red-ink">
              Please check your name and use a Nigerian mobile number, for example 0803 118 2290.
            </p>
          )}
          <button disabled={pending} className="w-fit rounded-full bg-brand-indigo px-6 py-3 font-extrabold text-white disabled:opacity-50">
            {pending ? "Sending…" : "Notify me"}
          </button>
        </form>
      )}
      <button type="button" onClick={onRestart} className="mt-6 font-extrabold text-brand-heading">
        Change my answers
      </button>
    </div>
  );
}

