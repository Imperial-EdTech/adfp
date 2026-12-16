import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SignupForm } from "@/components/account-forms";
import { ApplyStepsBar } from "@/components/apply-flow";
import { PageHead } from "@/components/page-parts";
import { safeNext } from "@/lib/safe-next";
import { isSignedIn } from "@/server/services/tracking";

export const metadata: Metadata = { title: "Create an account | ADFP", robots: { index: false } };

type Props = { searchParams: Promise<{ next?: string | string[] }> };

export default function SignupPage({ searchParams }: Props) {
  return (
    <main className="flex-1">
      <Suspense fallback={<Head checkout={false} />}>
        <Body searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

const Head = ({ checkout }: { checkout: boolean }) => (
  <PageHead
    kicker={checkout ? "Step 2 of 5" : "Account"}
    title="Create your account"
    intro={checkout ? "Just an email and a password. Next you will tell us about you." : "Track your applications in one place."}
  />
);

async function Body({ searchParams }: Props) {
  const raw = (await searchParams).next;
  const next = safeNext(Array.isArray(raw) ? raw[0] : raw);
  if (await isSignedIn()) redirect(next ?? "/account");
  const checkout = Boolean(next?.startsWith("/apply"));
  return (
    <>
      {checkout && <ApplyStepsBar current={1} />}
      <Head checkout={checkout} />
      <section className="mx-auto max-w-6xl px-5 py-12">
        <SignupForm next={next ?? undefined} />
        <p className="mt-6 text-sm text-brand-muted">
          Already have an account?{" "}
          <Link href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"} className="font-extrabold text-brand-heading">
            Log in
          </Link>
        </p>
      </section>
    </>
  );
}
