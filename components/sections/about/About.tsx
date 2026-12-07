import Image from "next/image";
import Link from "next/link";

import styles from "./about.module.css";

const ownershipAreas = [
  {
    title: "CRM architecture",
    description:
      "I structure properties, pipelines, lifecycle stages, permissions, and reporting around the way a team actually operates.",
  },
  {
    title: "Workflow automation",
    description:
      "I turn manual routing, follow-up, handoffs, notifications, and internal tasks into clear, maintainable workflows.",
  },
  {
    title: "Integrations and data flow",
    description:
      "I connect CRMs, forms, outreach tools, APIs, and n8n workflows so information reaches the right place without repeated entry.",
  },
  {
    title: "Reporting and visibility",
    description:
      "I organize the data and dashboards teams need to understand pipeline movement, ownership, and operational gaps.",
  },
  {
    title: "Connected web experiences",
    description:
      "When the workflow needs a customer-facing layer, I build the Next.js website, portal, dashboard, or lead experience around it.",
  },
];

const principles = [
  {
    title: "Map reality first",
    description:
      "I begin with the process, the people responsible for it, and the points where work currently slows down.",
  },
  {
    title: "Keep the system legible",
    description:
      "I use clear naming, deliberate logic, and documentation so the system can be understood after delivery.",
  },
  {
    title: "Build for the whole journey",
    description:
      "I consider what happens before a lead enters the CRM, inside the operation, and after the customer moves forward.",
  },
];

export default function About() {
  return (
    <section className={styles.section} aria-labelledby="about-title">
      <div className={styles.container}>
        <div className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>About Ambreen Fatima</p>
            <h1 id="about-title" className={styles.title}>
              I build the systems behind smoother customer operations.
            </h1>
            <p className={styles.lede}>
              I&apos;m a CRM automation specialist and Next.js developer. I
              design the architecture, workflows, integrations, reporting, and
              interfaces that turn disconnected tools into one practical
              operating system.
            </p>
            <p className={styles.introNote}>
              Through AAYI TECH, I bring HubSpot, GoHighLevel, n8n, APIs, and
              custom web development together under one clear technical owner.
            </p>

            <div className={styles.actions}>
              <Link href="/contact" className={styles.primaryAction}>
                Start a conversation
              </Link>
              <Link href="/approach" className={styles.secondaryAction}>
                See how I work
              </Link>
            </div>
          </div>

          <figure className={styles.profile}>
            <div className={styles.portraitFrame}>
              <Image
                src="/ambreen/ambreen-fatima.png"
                alt="Ambreen Fatima"
                width={560}
                height={560}
                sizes="(max-width: 860px) 84vw, 34vw"
                className={styles.portrait}
                priority
              />
            </div>
            <figcaption className={styles.profileCaption}>
              <span>Ambreen Fatima</span>
              <span>CRM automation specialist · Next.js developer</span>
            </figcaption>
            <dl className={styles.profileFacts}>
              <div>
                <dt>Based in</dt>
                <dd>Pakistan</dd>
              </div>
              <div>
                <dt>Working with</dt>
                <dd>Remote teams and businesses</dd>
              </div>
            </dl>
          </figure>
        </div>

        <div className={styles.story}>
          <div>
            <p className={styles.eyebrow}>One connected view</p>
            <h2 className={styles.sectionTitle}>
              The website and the workflow should tell the same story.
            </h2>
          </div>
          <div className={styles.storyCopy}>
            <p>
              A polished interface cannot fix an unclear process behind it.
              Equally, a capable CRM is limited when customers and teams have
              to work around it. I look at both sides: the experience people
              see and the operational logic that makes it work.
            </p>
            <p>
              That end-to-end perspective lets me diagnose the manual step,
              design the system, implement the automation, and create the
              connected web layer when the project needs one.
            </p>
          </div>
        </div>

        <section className={styles.ownership} aria-labelledby="ownership-title">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>End-to-end ownership</p>
              <h2 id="ownership-title" className={styles.sectionTitle}>
                What I can own across the system
              </h2>
            </div>
            <p>
              The exact scope depends on the business, but the work stays
              connected instead of being handed between unrelated specialists.
            </p>
          </div>

          <ol className={styles.ownershipList}>
            {ownershipAreas.map((area, index) => (
              <li key={area.title} className={styles.ownershipRow}>
                <span className={styles.rowNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.principles} aria-labelledby="principles-title">
          <div className={styles.principlesIntro}>
            <p className={styles.eyebrow}>Working principles</p>
            <h2 id="principles-title" className={styles.sectionTitle}>
              Powerful automation should still feel understandable.
            </h2>
          </div>
          <div className={styles.principleGrid}>
            {principles.map((principle, index) => (
              <article key={principle.title} className={styles.principle}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </section>

        <div className={styles.cta}>
          <div>
            <p className={styles.ctaLabel}>Have a process that still feels manual?</p>
            <h2>Let&apos;s identify the system it needs.</h2>
          </div>
          <Link href="/contact" className={styles.ctaLink}>
            Discuss your workflow
          </Link>
        </div>
      </div>
    </section>
  );
}
