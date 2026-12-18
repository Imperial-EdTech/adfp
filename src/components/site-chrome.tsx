import Image from "next/image";
import Link from "next/link";
import { PARTNER_LOGOS } from "@/content/logos";
import { HeaderIcons } from "@/components/header-icons";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/devices", label: "Shop" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/track", label: "Track" },
  { href: "/organisations", label: "For organisations" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-brand-line bg-surface/80 backdrop-blur-xl">
      {/* Store layout: logo hard left, menu in the middle, icons hard right. */}
      <div className="relative flex items-center justify-between gap-4 px-4 py-3 sm:px-7">
        <div className="lg:flex-1">
          <Link href="/" className="text-xl font-extrabold tracking-tight text-brand-heading">
            ADFP
          </Link>
        </div>
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          <nav aria-label="Main">
            <ul className="flex items-center gap-x-4 text-sm font-semibold text-brand-body xl:gap-x-6">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition-colors hover:text-brand-heading">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/eligibility"
            className="btn whitespace-nowrap rounded-full bg-brand-red px-4 py-2 text-sm font-extrabold text-white hover:bg-brand-red-dark active:scale-95"
          >
            Check eligibility
          </Link>
        </div>
        <div className="flex items-center justify-end gap-2 lg:flex-1">
          <ThemeToggle />
          <HeaderIcons />
          <MobileMenu items={NAV} />
        </div>
      </div>
      <div aria-hidden className="scroll-progress" />
    </header>
  );
}

const FOOTER_COLUMNS = [
  {
    title: "Quick Links",
    links: [
      { href: "/", label: "Home" },
      { href: "/devices", label: "Shop" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/help", label: "Contact" },
    ],
  },
  {
    title: "Categories",
    links: [
      { href: "/devices", label: "Smartphones" },
      { href: "/devices", label: "Laptops" },
      { href: "/devices", label: "Tablets" },
      { href: "/devices", label: "Mini PCs" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { href: "/help", label: "Help Center" },
      { href: "/faq", label: "FAQ" },
      { href: "/track", label: "Track Application" },
      { href: "/#support", label: "Technical support" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-brand-band px-5 py-10 text-sm text-brand-lilac">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <b className="text-xl text-white">ADFP</b>
            <p className="mt-1 text-xs">Affordable Devices Financing Program</p>
            <p className="mt-3 max-w-xs leading-relaxed">Quality devices. Fair monthly payments. Data from day one.</p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <b className="text-white">{col.title}</b>
              <ul className="mt-3 flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <hr className="border-white/10" />
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold text-brand-lilac">Our partners</span>
          {PARTNER_LOGOS.map((l) => (
            <Link key={l.name} href="/partners" className="flex h-12 items-center rounded-xl bg-white px-4">
              <Image src={`/images/${l.file}`} alt={l.name} width={l.w} height={l.h} unoptimized loading="eager" className="h-6 w-auto object-contain" />
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-4 text-xs leading-relaxed">
          <p className="max-w-3xl">
            Credit by LOTUS Bank, subject to approval. Monthly amounts are indicative. Devices by Imperial EdTech. SIM
            activation at T2 Mobile outlets.
          </p>
          <span className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
