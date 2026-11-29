import type { Metadata } from "next";

import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/" },
};

export default function AboutRoutePage() {
  return <AboutPage />;
}
