import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { registerInterestAction } from "@/app/programme/actions";
import { AddToApplicationButton } from "@/components/bag";
import { StockBadge } from "@/components/device-card";
import { PublicForm } from "@/components/public-form";
import { DeviceTabs } from "@/components/device-tabs";
import { HeartButton } from "@/components/heart-button";
import { PayPlan } from "@/components/pay-plan";
import { canApplyFor } from "@/domain/application";
import { DeviceImage } from "@/components/device-image";
import { monthlyByPeriod } from "@/domain/device";
import { getDevice, listDevices } from "@/server/services/catalogue";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return (await listDevices()).map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const device = await getDevice((await params).id);
  return { title: device ? `${device.name} | ADFP` : "Device not found | ADFP" };
}

export default async function DevicePage({ params }: Props) {
  const device = await getDevice((await params).id);
  if (!device) notFound();
  const monthly = monthlyByPeriod(device);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">
      <Link href="/devices" className="rise mb-5 inline-block text-sm font-extrabold text-brand-heading transition hover:-translate-x-0.5">
        ← All devices
      </Link>
      <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="pop relative overflow-hidden rounded-[2rem] border border-brand-line shadow-xl shadow-brand-indigo/10 lg:sticky lg:top-24">
          <div className="float">
            <DeviceImage device={device} heightClass="h-72 sm:h-[30rem]" priority />
          </div>
          <HeartButton deviceId={device.id} name={device.name} className="absolute right-4 top-4" />
        </div>
        <div className="rise flex flex-col gap-4" style={{ "--d": "100ms" } as React.CSSProperties}>
          <div className="flex flex-wrap items-center gap-3">
            {device.flag && (
              <span className="rounded-full px-3 py-1 text-xs font-extrabold text-white" style={{ background: device.flagColor ?? "var(--color-brand-indigo)" }}>
                {device.flag}
              </span>
            )}
            <p className="text-sm font-bold text-brand-muted">{device.categoryLabel}</p>
            <StockBadge stock={device.price.stock} />
          </div>
          <h1 className="text-4xl font-extrabold text-brand-heading">{device.name}</h1>
          <p className="text-lg text-brand-body">{device.shortDescription}</p>
          {monthly ? (
            <PayPlan monthly={monthly} fullPrice={device.price.priceNaira} />
          ) : (
            <p className="rounded-3xl bg-brand-soft p-5 font-bold text-brand-body">{device.price.availabilityNote ?? "Price coming soon."}</p>
          )}
          {canApplyFor(device) && <AddToApplicationButton deviceId={device.id} />}
          {device.goodFor.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {device.goodFor.map((g) => (
                <li key={g} className="rounded-full bg-brand-lilac-tint px-3 py-1 text-sm font-bold text-brand-heading">
                  {g}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["IET", "Set up before it reaches you", "var(--red-ink)"],
          ["SIM", "Activate at your nearest T2 Mobile outlet", "var(--teal-ink)"],
          ["0", "Collateral needed", "var(--orange-ink)"],
        ].map(([big, line, color]) => (
          <li key={big} className="lift rounded-3xl border border-brand-line bg-surface p-5">
            <b className="block text-3xl" style={{ color }}>{big}</b>
            <b className="mt-2 block text-brand-ink">{line}</b>
          </li>
        ))}
      </ul>

      {!canApplyFor(device) && (
        <section aria-labelledby="interest" className="mt-8">
          <h2 id="interest" className="text-lg font-extrabold text-brand-ink">
            {!device.retail ? "Request a quote" : device.price.stock === "out_of_stock" ? "Out of stock" : "Register your interest"}
          </h2>
          <p className="mb-3 mt-1 text-brand-body">
            {!device.retail
              ? "Bulk and business orders are priced on request. Tell us what you need."
              : device.price.stock === "out_of_stock"
                ? "Leave your number and we will tell you when it is back."
                : "Not available to order yet. Leave your number and we will tell you when it is."}
          </p>
          <PublicForm
            action={registerInterestAction}
            extra={{ deviceId: device.id, kind: device.retail ? "device_interest" : "quote" }}
            submitLabel={device.retail ? "Notify me" : "Request a quote"}
            successTitle="Thanks, we have it"
            successBody="We will be in touch soon."
            fields={[
              { name: "name", label: "Your name", autoComplete: "name" },
              { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
              ...(device.retail ? [] : [{ name: "message", label: "What do you need? (how many, for what)", type: "textarea" as const }]),
            ]}
          />
        </section>
      )}

      <DeviceTabs
        specs={device.specs}
        support={[
          { label: "Warranty", value: "1 year, local repairs. [Confirm warranty terms.]" },
          { label: "Set-up", value: "Windows, updates and apps installed by Imperial EdTech." },
          { label: "Delivery", value: "Delivered to you, or collected from a LOTUS Bank branch." },
          { label: "Help", value: "Monday to Saturday, 8am to 6pm." },
        ]}
      />
    </main>
  );
}
