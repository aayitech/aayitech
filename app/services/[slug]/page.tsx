import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldCheck } from "lucide-react";

import { services } from "@/data/services";
import styles from "./service-detail.module.css";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const serviceFallbacks: Record<string, { deliverables: string[]; technologies: string[] }> = {
  "ai-business-solutions": {
    deliverables: [
      "A defined AI use case tied to an existing business process",
      "Structured prompts, data handling, and review rules",
      "Human approval paths for sensitive or uncertain decisions",
      "Integration with the CRM or workflow where the team already works",
      "Testing notes and clear operating guidance",
    ],
    technologies: ["OpenAI", "CRM data", "APIs", "Webhooks", "Workflow automation"],
  },
  "full-stack-development": {
    deliverables: [
      "A clear information and conversion architecture",
      "Responsive, accessible pages and reusable components",
      "CRM, form, analytics, or portal integrations",
      "Performance and production-readiness checks",
      "Documentation for content and ongoing maintenance",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
  "api-development": {
    deliverables: [
      "A map of the systems, records, and ownership rules",
      "API or webhook connection design",
      "Validation, error handling, retries, and logging",
      "Secure credential and access boundaries",
      "Test cases and handover documentation",
    ],
    technologies: ["REST APIs", "Webhooks", "Node.js", "CRM APIs", "n8n"],
  },
  "database-backend": {
    deliverables: [
      "A practical data model for the required reporting",
      "Field mapping, validation, and cleanup rules",
      "Synchronization and exception handling",
      "Operational dashboards or reporting views",
      "Data ownership and maintenance documentation",
    ],
    technologies: ["CRM data", "SQL", "Node.js", "APIs", "Reporting"],
  },
};

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  return service
    ? {
        title: service.shortTitle,
        description: service.description,
        alternates: { canonical: `/services/${service.slug}` },
      }
    : { title: "Service not found" };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const fallback = serviceFallbacks[service.slug];
  const deliverables = service.benefits?.length ? service.benefits : fallback?.deliverables ?? [];
  const process = service.process?.length
    ? service.process
    : ["Diagnose", "Design", "Build and connect", "Validate", "Document and hand over"];
  const technologies = service.technologies?.length
    ? service.technologies.map((technology) => technology.name)
    : fallback?.technologies ?? [];

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>{service.badge} · AAYI TECH</p>
              <h1>{service.title} <span>{service.highlight}</span></h1>
              <p className={styles.lead}>{service.description}</p>
              <div className={styles.actions}>
                <Link className={styles.primaryAction} href="/contact">Discuss your system</Link>
                <Link className={styles.secondaryAction} href="/services">All services</Link>
              </div>
            </div>

            <aside className={styles.scopePanel} aria-label="Service engagement principles">
              <p className={styles.panelLabel}>WHAT THE ENGAGEMENT IS BUILT AROUND</p>
              <div className={styles.scopeList}>
                <div><span>Business process</span><p>The workflow and ownership come before the tool configuration.</p></div>
                <div><span>Connected delivery</span><p>CRM, automation, integration, and interface decisions are made together.</p></div>
                <div><span>Usable handover</span><p>Testing, access, exceptions, and maintenance are documented.</p></div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.deliverables} aria-labelledby="deliverables-title">
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>DELIVERABLES</p><h2 id="deliverables-title">What this service can include</h2></div>
            <p>The exact scope follows your operation, existing stack, access constraints, and priorities.</p>
          </div>
          <div className={styles.deliverableGrid}>
            {deliverables.map((item) => <div key={item}><Check aria-hidden="true" /><span>{item}</span></div>)}
          </div>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="process-title">
        <div className={styles.shell}>
          <div className={styles.processGrid}>
            <div>
              <p className={styles.eyebrow}>DELIVERY METHOD</p>
              <h2 id="process-title">A clear path from bottleneck to working system</h2>
              <p className={styles.processLead}>Each phase ends with something reviewable, so decisions stay visible and the build does not drift away from the business need.</p>
            </div>
            <ol className={styles.processList}>
              {process.map((step, index) => (
                <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={styles.technology} aria-labelledby="technology-title">
        <div className={styles.shell}>
          <div className={styles.technologyGrid}>
            <div>
              <p className={styles.eyebrow}>TECHNICAL LAYER</p>
              <h2 id="technology-title">Tools selected for the job they need to do</h2>
              <p>I use the smallest dependable stack that can support the workflow, access model, and maintenance needs.</p>
            </div>
            <div className={styles.techList}>{technologies.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
          <div className={styles.assurance}>
            <ShieldCheck aria-hidden="true" />
            <div><strong>Security and privacy are part of the implementation.</strong><p>Access is scoped, credentials stay out of public artifacts, and client data is never used as portfolio decoration.</p></div>
          </div>
        </div>
      </section>

      {service.faqs?.length ? (
        <section className={styles.faq} aria-labelledby="faq-title">
          <div className={styles.shell}>
            <div className={styles.faqGrid}>
              <div><p className={styles.eyebrow}>COMMON QUESTIONS</p><h2 id="faq-title">Before we begin</h2></div>
              <div className={styles.faqList}>
                {service.faqs.map((faq) => (
                  <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className={styles.finalCta} aria-labelledby="service-cta-title">
        <div className={styles.shell}>
          <div><p className={styles.eyebrow}>NEXT STEP</p><h2 id="service-cta-title">Start with the workflow that is costing your team the most attention.</h2></div>
          <div><p>Share the current process and tools. I&apos;ll help you identify the most useful place to begin.</p><Link href="/contact">Start a project brief</Link></div>
        </div>
      </section>
    </main>
  );
}
