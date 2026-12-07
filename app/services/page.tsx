import type { Metadata } from "next";

import Services from "@/components/sections/services/Services";

export const metadata: Metadata = {
  title: "CRM & Automation Services",
  description:
    "End-to-end HubSpot, GoHighLevel, n8n, workflow automation, API integration, reporting, and Next.js delivery by AAYI TECH.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "CRM & Automation Services | AAYI TECH",
    description:
      "One systems partner for CRM architecture, workflow automation, integrations, data, and connected web experiences.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <main>
      <Services />
    </main>
  );
}
