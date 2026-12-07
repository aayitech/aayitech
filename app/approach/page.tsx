import type { Metadata } from "next";

import Approach from "@/components/sections/approach/Approach";

export const metadata: Metadata = {
  title: "Automation Implementation Approach",
  description:
    "A structured method for diagnosing, designing, building, validating, and improving CRM and workflow automation systems.",
  alternates: { canonical: "/approach" },
  openGraph: {
    title: "Automation Implementation Approach | AAYI TECH",
    description:
      "A practical implementation method for connected CRM, workflow automation, validation, privacy, and handoff.",
    url: "/approach",
  },
};

export default function ApproachPage() {
  return (
    <main className="pt-20">
      <Approach contactHref="/contact" projectsHref="/projects" />
    </main>
  );
}
