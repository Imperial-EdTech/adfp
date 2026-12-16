import type { Metadata } from "next";
import { EligibilityQuiz } from "@/components/eligibility-quiz";
import { PageHead } from "@/components/page-parts";

export const metadata: Metadata = { title: "Eligibility check | ADFP" };

export default function EligibilityPage() {
  return (
    <main className="flex-1">
      <PageHead kicker="Eligibility check" title="See if you qualify." intro="Four questions. No ID, BVN or bank details. No effect on your credit." />
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <EligibilityQuiz />
      </div>
    </main>
  );
}
