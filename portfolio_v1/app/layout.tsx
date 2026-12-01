import type { Metadata } from "next";
import { Geist_Mono, Philosopher } from "next/font/google";
import { Suspense } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import AuroraBackground from "@/components/ui/aurora-background";
import { OrchidDecor } from "@/components/ui/orchid";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

import "./globals.css";

const philosopher = Philosopher({
  variable: "--font-philosopher",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = "Fitria Alysa Yasmin — Full Stack Developer & QA";
const siteDescription =
  "Portfolio of Fitria Alysa Yasmin, a junior Full Stack Developer and QA based in Jakarta, building tested web apps with React, Next.js, Node.js, and PostgreSQL.";
// Social share card (1200x630) shown when a link to the site is shared
const ogImage = {
  url: "/OGImage.png",
  width: 1200,
  height: 630,
  alt: "Hello, my name is Alysa Yasmin",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://alysayasmin.vercel.app"),
  title: { default: siteTitle, template: "%s | Alysa Yasmin" },
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: "Alysa Yasmin",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${philosopher.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-surface font-sans text-ink">
        <ThemeProvider enableColorScheme={false}>
          <MotionProvider>
          {/* Orchid theme backdrop: soft aurora plus orchid sprays, behind all content */}
          <AuroraBackground fixed starCount={60} />
          <OrchidDecor />
          <div id="top" className="flex min-h-screen flex-col overflow-x-clip">
            <Suspense fallback={<div className="h-[65px] border-b border-zinc-200 dark:border-zinc-800" />}>
              <Navbar />
            </Suspense>
            <main className="mx-auto flex w-full max-w-7xl flex-1 px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8">{children}</main>
            <Footer />
          </div>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
