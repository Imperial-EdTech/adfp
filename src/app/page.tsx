import { Band, ButtonLink, FaqList, Kicker } from "@/components/page-parts";
import { DeviceCard } from "@/components/device-card";
import { Reveal } from "@/components/reveal";
import { Carousel } from "@/components/carousel";
import { PricePicker } from "@/components/price-picker";
import { DeviceShowcase } from "@/components/device-showcase";
import { StepTabs } from "@/components/step-tabs";
import { AudienceShowcase } from "@/components/audience-showcase";
import { JoinTabs } from "@/components/join-tabs";
import { PARTNER_LOGOS } from "@/content/logos";
import { monthlyByPeriod } from "@/domain/device";
import { listDevices } from "@/server/services/catalogue";
import Image from "next/image";
import Link from "next/link";

const INCLUDED = [
  { big: "1", title: "Year warranty", line: "Local repairs and support.", fg: "#C8102E" },
  { big: "IET", title: "Set-up included", line: "Windows, updates and apps installed.", fg: "#C2410C" },
  { big: "0", title: "Collateral needed", line: "No guarantor either.", fg: "#0B6466" },
  { big: "SIM", title: "Help getting connected", line: "Activate your SIM at your nearest T2 Mobile outlet.", fg: "#9A5B00" },
  { big: "✓", title: "Delivery or collection", line: "Delivered to you, or collected from a LOTUS branch.", fg: "#22128C" },
  { big: "?", title: "A person to talk to", line: "Monday to Saturday, 8am to 6pm.", fg: "#1D4F7A" },
];

const SUPPORT = [
  ["Set up before you get it", "Windows, updates and apps installed."],
  ["Repairs under warranty", "1-year warranty with local repairs. [Confirm warranty terms.]"],
  ["Help when you ask", "Send a message and we reply within one working day."],
];

export default async function Home() {
  const devices = await listDevices();
  const featured = devices.slice(0, 4);
  const priced = devices.flatMap((d) => {
    const monthly = monthlyByPeriod(d);
    return monthly ? [{ id: d.id, name: d.name, monthly }] : [];
  });

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-soft px-5 py-14 sm:py-24">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden className="drift pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-teal-tint blur-3xl" />
        <div aria-hidden className="drift pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-brand-orange-tint blur-3xl" style={{ animationDelay: "-6s" }} />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col gap-6">
            <span className="rise w-fit rounded-full bg-brand-teal-tint px-3 py-1 text-sm font-extrabold text-brand-teal-ink">
              Open to working Nigerians
            </span>
            <h1 className="rise max-w-3xl text-4xl font-extrabold tracking-tight text-brand-heading sm:text-6xl" style={{ "--d": "80ms" } as React.CSSProperties}>
              Get the device you need now. Pay <span className="text-brand-red-ink">small-small</span> every month.
            </h1>
            <p className="rise max-w-2xl text-lg text-brand-body" style={{ "--d": "160ms" } as React.CSSProperties}>
              A phone, tablet or laptop, set up and ready to use. Pay monthly.
            </p>
            <div className="rise flex flex-wrap gap-3" style={{ "--d": "240ms" } as React.CSSProperties}>
              <ButtonLink href="/eligibility">Check if you qualify →</ButtonLink>
              <ButtonLink href="/devices" variant="line">
                See devices and prices
              </ButtonLink>
            </div>
          </div>

          <div className="pop mx-auto w-full min-w-0 max-w-md lg:max-w-none" style={{ "--d": "200ms" } as React.CSSProperties}>
            <DeviceShowcase />
          </div>
        </div>
      </section>

      {/* Partners */}
      <section aria-label="Our partners" className="border-y border-brand-line px-5 py-6">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-around gap-4">
          {PARTNER_LOGOS.map((l) => (
            <li key={l.name}>
              <Link href="/partners" className="flex h-16 items-center rounded-2xl bg-white px-6">
                <Image src={`/images/${l.file}`} alt={l.name} width={l.w} height={l.h} unoptimized loading="eager" className="h-9 w-auto object-contain" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <Band>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <Kicker>How it works</Kicker>
            <h2 className="mt-1 text-3xl font-extrabold text-brand-ink">
              Four steps to your device.
            </h2>
          </div>
          <Link href="/how-it-works" className="font-extrabold text-brand-heading">
            See the details →
          </Link>
        </div>
        <StepTabs />
      </Band>

      {/* What comes with a device */}
      <Band className="overflow-hidden bg-brand-soft">
        <Reveal>
          <Kicker>Every device comes with</Kicker>
          <h2 className="mt-1 text-3xl font-extrabold text-brand-ink">More than the box.</h2>
        </Reveal>
        <Reveal className="mt-6">
          <Carousel label="What your device comes with">
            {INCLUDED.map((c) => (
              <div key={c.title} className="flex w-full flex-col gap-3 rounded-3xl border border-brand-line bg-surface p-7" style={{ "--accent": c.fg } as React.CSSProperties}>
                <span className="accent-text text-6xl font-extrabold leading-none">{c.big}</span>
                <h3 className="text-xl font-extrabold text-brand-ink">{c.title}</h3>
                <p className="text-brand-body">{c.line}</p>
              </div>
            ))}
          </Carousel>
        </Reveal>
      </Band>

      {/* Devices */}
      <Band>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Kicker color="var(--color-brand-red)">Devices</Kicker>
            <h2 className="mt-1 text-3xl font-extrabold text-brand-ink">Popular devices.</h2>
          </div>
          <Link href="/devices" className="font-extrabold text-brand-heading">
            See all devices →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((d, i) => (
            <Reveal key={d.id} delay={i * 90}>
              <DeviceCard device={d} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-brand-muted">
          Amounts are indicative. LOTUS Bank confirms yours.
        </p>
      </Band>

      {/* Monthly price picker */}
      {priced.length > 0 && (
        <Band className="bg-brand-soft">
          <Reveal>
            <Kicker color="var(--color-brand-red)">What would I pay?</Kicker>
            <h2 className="mt-1 mb-6 text-3xl font-extrabold text-brand-ink">See your monthly price.</h2>
            <PricePicker devices={priced} />
            <p className="mt-4 text-sm text-brand-muted">Amounts are indicative. LOTUS Bank confirms yours.</p>
          </Reveal>
        </Band>
      )}

      {/* Technical support */}
      <section id="support" className="scroll-mt-20 px-5 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <Kicker>Technical support</Kicker>
            <h2 className="mt-1 text-3xl font-extrabold text-brand-ink">You are not on your own.</h2>
            <p className="mt-3 text-lg text-brand-body">Imperial EdTech sets up your device and supports it after you get it.</p>
            <ul className="mt-6 flex flex-col gap-4">
              {SUPPORT.map(([title, line], i) => (
                <li key={title} className="flex gap-4">
                  <span aria-hidden className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-teal font-extrabold text-white">{i + 1}</span>
                  <span>
                    <b className="block text-brand-ink">{title}</b>
                    <span className="text-brand-body">{line}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/help" variant="teal">Get technical support</ButtonLink>
              <ButtonLink href="/faq" variant="line">Read the FAQ</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative h-80 overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-indigo/20 sm:h-[26rem]">
              <Image src="/images/factory.webp" alt="Technicians testing computers at a software testing and quality control line" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who it's for */}
      <Band className="bg-brand-indigo-dark">
        <Kicker color="#FF9760">Who it’s for</Kicker>
        <h2 className="mt-1 mb-6 text-3xl font-extrabold text-white">Built for everyone who works.</h2>
        <AudienceShowcase />
      </Band>

      {/* Eligibility CTA */}
      <Band className="bg-brand-indigo">
        <Reveal className="max-w-2xl text-white">
          <Kicker color="#7FE3E4">Eligibility check</Kicker>
          <h2 className="mt-1 text-3xl font-extrabold">See if you qualify.</h2>
          <p className="mt-3 text-lg text-brand-lilac">
            Four questions. No ID or bank details. No effect on your credit.
          </p>
          <div className="mt-6">
            <ButtonLink href="/eligibility">Start the check →</ButtonLink>
          </div>
        </Reveal>
      </Band>

      {/* FAQ */}
      <Band>
        <Reveal className="grid gap-10 lg:grid-cols-2">
          <div>
            <Kicker>Questions</Kicker>
            <h2 className="mt-1 text-3xl font-extrabold text-brand-ink">Questions?</h2>
            <div className="mt-6">
              <ButtonLink href="/help" variant="line">Talk to a person</ButtonLink>
            </div>
          </div>
          <div>
            <FaqList limit={5} />
            <Link href="/faq" className="mt-4 inline-block font-extrabold text-brand-heading">
              All questions →
            </Link>
          </div>
        </Reveal>
      </Band>

      {/* Organisations and Champions */}
      <Band className="bg-brand-soft">
        <Kicker color="var(--heading)">For organisations and Champions</Kicker>
        <h2 className="mt-1 mb-6 text-3xl font-extrabold text-brand-ink">Bring ADFP to your people.</h2>
        <JoinTabs />
      </Band>
    </main>
  );
}
