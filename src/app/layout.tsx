import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CompleteApplicationBar } from "@/components/bag";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ADFP | Affordable Devices Financing Program",
  description:
    "Quality devices, fair monthly payments and data that works from day one, for every working Nigerian.",
};

/** Sets the theme before the first paint: the visitor's saved choice, else their device setting. */
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
        <Suspense fallback={null}>
          <CompleteApplicationBar />
        </Suspense>
      </body>
    </html>
  );
}
