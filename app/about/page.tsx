import type { Metadata } from "next";

import About from "@/components/sections/about/About";

export const metadata: Metadata = {
  title: "About Ambreen Fatima",
  description:
    "Meet Ambreen Fatima, the CRM automation specialist and Next.js developer behind AAYI TECH.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Ambreen Fatima | AAYI TECH",
    description:
      "CRM architecture, workflow automation, integrations, and connected web systems designed by Ambreen Fatima.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <main className="bg-background pt-20 text-foreground">
      <About />
    </main>
  );
}
