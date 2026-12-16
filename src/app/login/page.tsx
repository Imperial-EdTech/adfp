import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { PasswordLoginForm } from "@/components/account-forms";
import { CustomerLoginForm } from "@/components/login-form";
import { PageHead } from "@/components/page-parts";
import { safeNext } from "@/lib/safe-next";
import { isSignedIn } from "@/server/services/tracking";

export const metadata: Metadata = { title: "Log in | ADFP", robots: { index: false } };

type Props = { searchParams: Promise<{ next?: string | string[] }> };

export default function LoginPage({ searchParams }: Props) {
  return (
    <main className="flex-1">
      <PageHead kicker="Log in" title="Log in to your account" intro="Use your email and password." />
      <section className="mx-auto max-w-6xl px-5 py-12">
        <Suspense fallback={null}>
          <Gate searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}

// Already signed in: go straight to the account.
async function Gate({ searchParams }: Props) {
  const raw = (await searchParams).next;
  const next = safeNext(Array.isArray(raw) ? raw[0] : raw);
  if (await isSignedIn()) redirect(next ?? "/account");
  return (
    <div className="flex flex-col gap-6">
      <PasswordLoginForm next={next ?? undefined} />
      <p className="text-sm text-brand-body">
        <Link href="/login/reset" className="font-extrabold text-brand-heading">
          Forgot your password?
        </Link>
        {" · "}
        <Link href={next ? `/signup?next=${encodeURIComponent(next)}` : "/signup"} className="font-extrabold text-brand-heading">
          Create an account
        </Link>
      </p>
      <details className="max-w-md rounded-3xl border border-brand-line bg-surface p-5">
        <summary className="cursor-pointer font-extrabold text-brand-heading">No account? Use your application code</summary>
        <div className="mt-4">
          <CustomerLoginForm />
        </div>
      </details>
    </div>
  );
}
