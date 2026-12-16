import Link from "next/link";
import { portalCard, StatusBadge } from "@/components/portal/ui";
import { ROLE_LABELS, STATUS_LABELS, visibleStatuses } from "@/domain/permissions";
import { nextStep } from "@/domain/status";
import { requireStaff } from "@/server/auth/session";
import { listQueue } from "@/server/services/portal";

type Props = { searchParams: Promise<{ error?: string; view?: string }> };

export default async function PortalHome({ searchParams }: Props) {
  const session = await requireStaff();
  const rows = await listQueue(session);
  const { error, view } = await searchParams;

  // "Your queue": applications waiting on a step this role owns.
  const mine = rows.filter((r) => nextStep(r.status)?.owner === session.role);
  const count = (s: string) => rows.filter((r) => r.status === s).length;
  const statuses = visibleStatuses(session.role);
  // The tiles choose which list shows: what is waiting on you, or everything at one stage.
  const tiles = [
    { id: "mine", label: "Waiting on you", list: mine },
    ...(["approved", "delivered", "declined"] as const)
      .filter((s) => statuses.includes(s))
      .map((s) => ({ id: s, label: STATUS_LABELS[s], list: rows.filter((r) => r.status === s) })),
  ];
  const active = tiles.find((t) => t.id === view) ?? tiles[0];
  const most = Math.max(1, ...statuses.map(count));

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
      {error === "forbidden" && (
        <p role="alert" className="mb-4 rounded-xl bg-brand-red-tint p-3 font-bold text-brand-red-ink">
          Your role cannot open that page.
        </p>
      )}
      <h1 className="text-3xl font-extrabold text-brand-heading">Welcome, {session.displayName}</h1>
      <p className="mt-1 text-brand-body">{ROLE_LABELS[session.role]}</p>

      <nav aria-label="Lists" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <Link
            key={t.id}
            href={`/portal?view=${t.id}`}
            aria-current={t.id === active.id ? "true" : undefined}
            className={`lift rounded-3xl border-2 p-5 ${t.id === active.id ? "border-brand-indigo bg-brand-indigo text-white" : "border-brand-line bg-surface text-brand-ink"}`}
          >
            <span className="block text-sm font-extrabold">{t.label}</span>
            <span className="mt-1 block text-4xl font-extrabold">{t.list.length}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <section aria-labelledby="queue" className={portalCard}>
          <h2 id="queue" className="text-lg font-extrabold">
            {active.label}
          </h2>
          {active.list.length === 0 ? (
            <p className="mt-2 text-brand-muted">
              {active.id === "mine" ? "Nothing is waiting on your team right now." : "No applications here."}
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-brand-line">
              {active.list.slice(0, 8).map((r) => (
                <li key={r.code} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <span className="flex items-center gap-3">
                    <span aria-hidden className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand-lilac-tint font-extrabold text-brand-heading">
                      {r.customerName.charAt(0)}
                    </span>
                    <span>
                      <b className="block text-brand-ink">{r.customerName}</b>
                      <span className="text-sm text-brand-muted">
                        <Link href={`/portal/applications/${r.code}`} className="font-extrabold text-brand-heading">
                          {r.code}
                        </Link>{" "}
                        · {r.devices}
                      </span>
                    </span>
                  </span>
                  <StatusBadge status={r.status} />
                </li>
              ))}
            </ul>
          )}
          {active.list.length > 0 && (
            <p className="mt-3 text-sm text-brand-muted">
              {active.list.length} {active.list.length === 1 ? "application" : "applications"}.
            </p>
          )}
        </section>

        <section aria-labelledby="counts" className={portalCard}>
          <h2 id="counts" className="text-lg font-extrabold">
            All applications by status
          </h2>
          <dl className="mt-4 flex flex-col gap-4">
            {statuses.map((s) => (
              <div key={s}>
                <div className="flex justify-between text-sm">
                  <dt className="text-brand-body">{STATUS_LABELS[s]}</dt>
                  <dd className="font-extrabold text-brand-ink">{count(s)}</dd>
                </div>
                <div aria-hidden className="mt-1.5 h-2 rounded-full bg-brand-line">
                  <div className="h-2 rounded-full bg-brand-teal" style={{ width: `${(count(s) / most) * 100}%` }} />
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-5">
            <Link href="/portal/applications" className="font-extrabold text-brand-heading">
              View all applications →
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
