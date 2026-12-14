import type { Metadata } from "next";
import { Suspense } from "react";
import { RequireAccount } from "@/components/apply-gate";
import { ApplyFlow } from "@/components/apply-flow";
import { canApplyFor } from "@/domain/application";
import { listDevices } from "@/server/services/catalogue";
import { listCollectionPoints, listEmployers } from "@/server/services/programme";

export const metadata: Metadata = { title: "Apply | ADFP", robots: { index: false } };

export default async function ApplyStepPage() {
  const [devices, employers, points] = await Promise.all([listDevices(), listEmployers(), listCollectionPoints()]);
  return (
    <main className="flex-1">
      <Suspense fallback={null}>
        <RequireAccount next="/apply/repayment" />
      </Suspense>
      <ApplyFlow step="repayment" signedIn devices={devices.filter(canApplyFor)} employers={employers} points={points} />
    </main>
  );
}
