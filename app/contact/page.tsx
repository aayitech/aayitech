import type { Metadata } from "next";

import Contact from "@/components/sections/contact/Contact";

export const metadata: Metadata = {
  title: "Contact Ambreen Fatima",
  description:
    "Contact Ambreen Fatima about CRM architecture, n8n automation, integrations, and connected Next.js systems.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Ambreen Fatima | AAYI TECH",
    description:
      "Share the workflow, CRM, integration, or connected web system you want to improve.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="bg-background pt-20 text-foreground">
      <Contact />
    </main>
  );
}
