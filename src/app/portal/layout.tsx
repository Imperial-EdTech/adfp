import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  canManageProgramme,
  canManageTeam,
  canReadChampionsAndInbox,
  canReadOrganisations,
  canViewRepayments,
  ROLE_LABELS,
} from "@/domain/permissions";
import { getAuthState } from "@/server/auth/session";
import { PortalNav } from "@/components/portal/portal-nav";
import { signOutAction } from "./actions";

export const metadata: Metadata = {
  title: "Partner portal | ADFP",
  robots: { index: false, follow: false },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="h-12 border-b border-brand-line bg-brand-indigo-dark" />}>
        <PortalBar />
      </Suspense>
      <Suspense fallback={<p className="p-8 text-brand-muted">Loading…</p>}>{children}</Suspense>
    </>
  );
}

async function PortalBar() {
  const auth = await getAuthState();
  if (auth.state !== "ready") {
    return (
      <div className="bg-brand-indigo-dark px-5 py-3 text-sm font-bold text-white">
        <div className="mx-auto max-w-6xl">ADFP partner portal</div>
      </div>
    );
  }
  const { session } = auth;
  return (
    <div className="bg-brand-indigo-dark px-5 py-3 text-sm text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <nav aria-label="Portal" className="flex flex-wrap items-center gap-1 font-bold">
          <span className="mr-3 text-brand-teal-bright">Partner portal</span>
          <PortalNav
            links={[
              { href: "/portal", label: "Overview", show: true },
              { href: "/portal/admin", label: "Admin", show: canManageTeam(session.role) },
              { href: "/portal/applications", label: "Applications", show: true },
              { href: "/portal/devices", label: "Devices", show: canManageProgramme(session.role) },
              { href: "/portal/organisations", label: "Organisations", show: canReadOrganisations(session.role) },
              { href: "/portal/champions", label: "Champions", show: canReadChampionsAndInbox(session.role) },
              { href: "/portal/inbox", label: "Inbox", show: canReadChampionsAndInbox(session.role) },
              { href: "/portal/repayments", label: "Repayments", show: canViewRepayments(session.role) },
              { href: "/portal/reports", label: "Reports", show: true },
              { href: "/portal/team", label: "Team", show: canManageTeam(session.role) },
            ].filter((l) => l.show).map(({ href, label }) => ({ href, label }))}
          />
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/portal/account" className="hover:underline">
            {session.displayName} · {ROLE_LABELS[session.role]}
          </Link>
          <form action={signOutAction}>
            <button className="rounded-full border border-white/40 px-3 py-1 font-bold hover:bg-white/10">Sign out</button>
          </form>
        </div>
      </div>
    </div>
  );
}
