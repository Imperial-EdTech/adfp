import { Band, ButtonLink, FaqList, Kicker } from "@/components/page-parts";
import { DeviceCard } from "@/components/device-card";
import { Reveal } from "@/components/reveal";
import { Carousel } from "@/components/carousel";
import { PricePicker } from "@/components/price-picker";
import { DeviceShowcase } from "@/components/device-showcase";
import { PartnerStrip } from "@/components/partner-strip";
import { StepTabs } from "@/components/step-tabs";
import { AudienceShowcase } from "@/components/audience-showcase";
import { JoinTabs } from "@/components/join-tabs";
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
      <section className="relative overflow-hidden bg-brand-soft px-5 py-8 sm:py-12">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden className="drift pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-teal-tint blur-3xl" />
        <div aria-hidden className="drift pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-brand-orange-tint blur-3xl" style={{ animationDelay: "-6s" }} />
        <div className="relative mx-auto max-w-6xl">
          <DeviceShowcase>
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href="/eligibility">Check if you qualify →</ButtonLink>
              <ButtonLink href="/devices" variant="line">
                See all devices
              </ButtonLink>
            </div>
          </DeviceShowcase>
        </div>
      </section>

      {/* Partners */}
      <section aria-labelledby="partners" className="border-y border-brand-line py-12">
        <h2 id="partners" className="mb-7 px-5 text-center text-3xl font-extrabold text-brand-heading">
          Meet the official partners.
        </h2>
        <PartnerStrip />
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
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((d, i) => (
            <Reveal key={d.id} delay={i * 90}>
              <DeviceCard device={d} featured />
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
