import Link from "next/link";

import { services } from "@/data/services";

import styles from "./services-page.module.css";

const serviceOrder = [
  "crm-implementation",
  "workflow-automation",
  "api-development",
  "database-backend",
  "ai-business-solutions",
  "full-stack-development",
];

const orderedServices = serviceOrder.flatMap((slug) => {
  const service = services.find((item) => item.slug === slug);
  return service ? [service] : [];
});

const deliverySequence = [
  {
    number: "01",
    title: "Architect",
    description: "Define the CRM, data model, ownership, and operational rules.",
  },
  {
    number: "02",
    title: "Automate",
    description: "Remove repetitive work with clear triggers, actions, and safeguards.",
  },
  {
    number: "03",
    title: "Connect",
    description: "Keep forms, platforms, APIs, and reporting in sync.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Document, test, hand over, and support the system as one whole.",
  },
];

export default function Services() {
  const [primaryService, ...connectedServices] = orderedServices;

  if (!primaryService) return null;

  return (
    <section className={styles.page} aria-labelledby="services-title">
      <div className={styles.container}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Services / End-to-end delivery</p>
            <h1 id="services-title">
              CRM, automation, and every system around them.
            </h1>
            <p className={styles.intro}>
              I design the operating system behind your customer journey—from
              CRM architecture and n8n workflows to integrations, reporting,
              and the interfaces your team actually uses.
            </p>
          </div>

          <aside className={styles.heroNote} aria-label="Engagement scope">
            <p className={styles.noteLabel}>One accountable systems partner</p>
            <p>
              Architecture, implementation, integration, documentation, and
              handover stay connected from first decision to final delivery.
            </p>
            <dl className={styles.scopeList}>
              <div>
                <dt>Core</dt>
                <dd>HubSpot · GoHighLevel</dd>
              </div>
              <div>
                <dt>Automation</dt>
                <dd>n8n · Make · Zapier</dd>
              </div>
              <div>
                <dt>Extension</dt>
                <dd>APIs · Data · Next.js</dd>
              </div>
            </dl>
          </aside>
        </header>

        <section className={styles.flagship} aria-labelledby="flagship-title">
          <div className={styles.flagshipMeta}>
            <span aria-hidden="true">01</span>
            <p>Flagship capability</p>
          </div>

          <div className={styles.flagshipBody}>
            <p className={styles.flagshipLabel}>{primaryService.badge}</p>
            <h2 id="flagship-title">{primaryService.shortTitle}</h2>
            <p className={styles.flagshipDescription}>
              {primaryService.description}
            </p>

            {primaryService.benefits?.length ? (
              <ul className={styles.capabilityList}>
                {primaryService.benefits.slice(0, 6).map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            ) : null}

            <Link
              className={styles.flagshipLink}
              href={`/services/${primaryService.slug}`}
            >
              Explore CRM implementation
            </Link>
          </div>
        </section>

        <section className={styles.catalogue} aria-labelledby="catalogue-title">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>Capability catalogue</p>
            <h2 id="catalogue-title">
              Connected services, designed as one operating system.
            </h2>
            <p>
              Start with the bottleneck that matters now. Each capability can
              stand alone or connect into a wider CRM and automation roadmap.
            </p>
          </div>

          <div className={styles.serviceList}>
            {connectedServices.map((service, index) => (
              <article className={styles.serviceRow} key={service.slug}>
                <div className={styles.serviceMeta}>
                  <span>{String(index + 2).padStart(2, "0")}</span>
                  <p>{service.badge}</p>
                </div>

                <div className={styles.serviceCopy}>
                  <h3>{service.shortTitle}</h3>
                  <p>{service.description}</p>
                </div>

                <Link
                  className={styles.serviceLink}
                  href={`/services/${service.slug}`}
                  aria-label={`View ${service.shortTitle}`}
                >
                  View service
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.sequence} aria-labelledby="sequence-title">
          <div className={styles.sequenceHeading}>
            <p className={styles.eyebrow}>How the work connects</p>
            <h2 id="sequence-title">One delivery line, not a chain of handoffs.</h2>
          </div>

          <ol className={styles.sequenceList}>
            {deliverySequence.map((step) => (
              <li key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <aside className={styles.privateNote}>
          <p className={styles.eyebrow}>Private by design</p>
          <div>
            <h2>
              Your client data and internal workflows do not need to become
              public portfolio content.
            </h2>
            <p>
              We can evaluate fit through architecture, delivery scope, and
              operational requirements while keeping sensitive systems and
              client work confidential.
            </p>
          </div>
        </aside>

        <section className={styles.cta} aria-labelledby="services-cta-title">
          <div>
            <p className={styles.ctaLabel}>Have a system that is not working?</p>
            <h2 id="services-cta-title">
              Bring the whole workflow. We will find the right place to start.
            </h2>
          </div>
          <Link className={styles.ctaLink} href="/contact">
            Discuss your systems
          </Link>
        </section>
      </div>
    </section>
  );
}
