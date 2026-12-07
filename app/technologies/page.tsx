import type { Metadata } from "next";

import TechStack from "@/components/sections/tech-stack/TechStack";

export const metadata: Metadata = {
  title: "Technology Architecture",
  description:
    "The CRM, automation, integration, data, Next.js, and infrastructure stack used to build dependable connected business systems.",
  alternates: {
    canonical: "/technologies",
  },
  openGraph: {
    title: "Technology Architecture | AAYI TECH",
    description:
      "A systems-first technology stack organised around CRM, orchestration, integration, experience, and operations.",
    url: "/technologies",
  },
};

export default function TechnologiesPage() {
  return (
    <main>
      <TechStack />
    </main>
  );
}
