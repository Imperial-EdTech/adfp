import type { Metadata } from "next";
import { Suspense } from "react";
import { ApplyFlow } from "@/components/apply-flow";
import { canApplyFor } from "@/domain/application";
import { listDevices } from "@/server/services/catalogue";
import { listCollectionPoints, listEmployers } from "@/server/services/programme";
import { currentAccountId } from "@/server/services/tracking";

export const metadata: Metadata = { title: "Apply | ADFP", robots: { index: false } };

export default async function ApplyStepPage() {
  const [devices, employers, points] = await Promise.all([listDevices(), listEmployers(), listCollectionPoints()]);
  return (
    <main className="flex-1">
      <Suspense fallback={<ApplyFlow step="review" signedIn={false} devices={devices.filter(canApplyFor)} employers={employers} points={points} />}>
        <Flow devices={devices.filter(canApplyFor)} employers={employers} points={points} />
      </Suspense>
    </main>
  );
}

// Per-visitor (is there an account yet?), so it sits in its own Suspense boundary.
async function Flow(props: Omit<React.ComponentProps<typeof ApplyFlow>, "step" | "signedIn">) {
  const signedIn = Boolean(await currentAccountId());
  return <ApplyFlow step="review" signedIn={signedIn} {...props} />;
}
