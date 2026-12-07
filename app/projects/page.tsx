import type { Metadata } from "next";

import Projects from "@/components/sections/projects/Projects";

export const metadata: Metadata = {
  title: "CRM & Automation Projects",
  description:
    "Selected CRM architecture, workflow automation, integration, and infrastructure work presented through privacy-safe system maps.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "CRM & Automation Projects | AAYI TECH",
    description:
      "Privacy-safe examples of connected CRM, automation, integration, and operational infrastructure work.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="pt-20">
      <Projects contactHref="/contact" approachHref="/approach" />
    </main>
  );
}
