import Link from "next/link";

import styles from "./projects-page.module.css";

type Diagram = {
  inputs: string[];
  core: string;
  outputs: string[];
};

type Engagement = {
  slug: string;
  title: string;
  context: string;
  evidence: "Anonymized engagement" | "Process proof";
  summary: string;
  challenge: string;
  delivery: string[];
  stack: string[];
  diagram: Diagram;
};

const engagements: Engagement[] = [
  {
    slug: "ai-crm-business-automation",
    title: "A connected CRM operating system for procurement work",
    context: "CRM architecture · qualification · workflow automation",
    evidence: "Anonymized engagement",
    summary:
      "A fragmented lead and supplier journey was reorganized around one operating model, with clearer ownership from first signal through follow-up and reporting.",
    challenge:
      "Customer context, outreach activity, and operational follow-up lived across separate tools. The system needed to coordinate the work without forcing the team to manage another layer of manual administration.",
    delivery: [
      "Pipeline and lifecycle architecture",
      "Qualification and routing logic",
      "Triggered communication workflows",
      "Shared operational reporting",
    ],
    stack: [
      "HubSpot",
      "GoHighLevel",
      "Apollo",
      "OpenAI",
      "Google Workspace",
      "API integrations",
    ],
    diagram: {
      inputs: ["Lead sources", "Supplier activity", "Team updates"],
      core: "CRM decision layer",
      outputs: ["Qualified queues", "Follow-up", "Reporting"],
    },
  },
  {
    slug: "enterprise-hubspot-crm",
    title: "A reusable CRM structure for teams with different sales motions",
    context: "Data model · permissions · pipelines · reporting",
    evidence: "Anonymized engagement",
    summary:
      "Multiple CRM environments were shaped around the way each team actually worked, rather than asking every team to fit the same default pipeline.",
    challenge:
      "Inconsistent fields, manual updates, and disconnected reporting made it difficult to understand ownership and progression across the customer lifecycle.",
    delivery: [
      "Contact and company data structure",
      "Role-aware pipeline configuration",
      "Workflow and notification logic",
      "Dashboards aligned to operating questions",
    ],
    stack: [
      "HubSpot CRM",
      "Custom properties",
      "Native workflows",
      "Webhooks",
      "Reporting dashboards",
      "Workspace administration",
    ],
    diagram: {
      inputs: ["Forms", "Imports", "Outbound"],
      core: "Lifecycle model",
      outputs: ["Ownership", "Tasks", "Dashboards"],
    },
  },
  {
    slug: "technical-infrastructure-email-systems",
    title: "The infrastructure layer that keeps automation dependable",
    context: "Domains · email authentication · access · monitoring",
    evidence: "Process proof",
    summary:
      "Automation is only useful when the surrounding infrastructure is trustworthy. This pattern connects workspace administration, domain controls, and delivery checks to the wider CRM system.",
    challenge:
      "Workflow failures can begin outside the workflow itself: an unverified domain, unclear access, inconsistent DNS, or an email channel that is not being monitored.",
    delivery: [
      "Workspace and access configuration",
      "SPF, DKIM, and DMARC setup",
      "Domain and DNS coordination",
      "Handoff notes and control checks",
    ],
    stack: [
      "Google Workspace",
      "Cloudflare",
      "DNS",
      "SPF",
      "DKIM",
      "DMARC",
    ],
    diagram: {
      inputs: ["Domain", "Identity", "CRM events"],
      core: "Trust and delivery controls",
      outputs: ["Authenticated mail", "Access clarity", "Monitoring"],
    },
  },
];

const capabilities = [
  {
    title: "CRM architecture",
    detail: "Lifecycle models, pipelines, data structure, permissions, and reporting that reflect the real operation.",
  },
  {
    title: "Workflow orchestration",
    detail: "n8n, native CRM workflows, webhooks, and API connections designed around clear decisions and failure paths.",
  },
  {
    title: "AI-assisted operations",
    detail: "Carefully scoped classification, drafting, enrichment, and review steps with human control where it matters.",
  },
  {
    title: "Connected web experiences",
    detail: "Forms, portals, and business interfaces that move clean data into the systems responsible for the next action.",
  },
];

function SystemDiagram({ diagram, label }: { diagram: Diagram; label: string }) {
  return (
    <figure className={styles.systemDiagram} aria-label={label}>
      <figcaption className={styles.diagramCaption}>Illustrative system map</figcaption>

      <div className={styles.nodeRow}>
        {diagram.inputs.map((item) => (
          <span className={styles.diagramNode} key={item}>
            {item}
          </span>
        ))}
      </div>

      <span className={styles.diagramRail} aria-hidden="true" />
      <div className={styles.coreNode}>{diagram.core}</div>
      <span className={styles.diagramRail} aria-hidden="true" />

      <div className={styles.nodeRow}>
        {diagram.outputs.map((item) => (
          <span className={styles.diagramNode} key={item}>
            {item}
          </span>
        ))}
      </div>
    </figure>
  );
}

interface ProjectsProps {
  contactHref?: string;
  approachHref?: string;
}

export default function Projects({
  contactHref = "/contact",
  approachHref = "/approach",
}: ProjectsProps) {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="projects-title">
        <div className={`${styles.shell} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Selected systems work</p>
            <h1 id="projects-title" className={styles.heroTitle}>
              Proof of the system, without exposing the client.
            </h1>
            <p className={styles.heroLead}>
              CRM architecture, workflow automation, integrations, and the
              operational infrastructure that keeps them useful after launch.
              The examples below show the thinking and system design while
              keeping private records out of public view.
            </p>

            <div className={styles.heroActions}>
              <Link className={styles.primaryLink} href={contactHref}>
                Discuss your system
              </Link>
              <Link className={styles.secondaryLink} href={approachHref}>
                See the implementation method
              </Link>
            </div>

            <p className={styles.privacyLine}>
              Anonymized by default · No client screens or records displayed
            </p>
          </div>

          <SystemDiagram
            label="Illustrative architecture connecting business inputs to a CRM and workflow layer, then to operational outputs"
            diagram={{
              inputs: ["Business signals", "Forms and inboxes", "CRM events"],
              core: "Connected automation system",
              outputs: ["Next action", "Team visibility", "Control"],
            }}
          />
        </div>
      </section>

      <section className={styles.workSection} aria-labelledby="selected-work-title">
        <div className={styles.shell}>
          <header className={styles.sectionIntro}>
            <div>
              <p className={styles.sectionLabel}>Selected work</p>
              <h2 id="selected-work-title" className={styles.sectionTitle}>
                Systems explained through decisions, not confidential screenshots.
              </h2>
            </div>
            <p className={styles.sectionCopy}>
              Each example is intentionally reduced to the operational problem,
              the system pattern, and the work delivered. Client-specific data,
              interfaces, and identifiers stay private.
            </p>
          </header>

          <div className={styles.engagementList}>
            {engagements.map((engagement) => (
              <article className={styles.engagement} key={engagement.title}>
                <div className={styles.engagementHeading}>
                  <p className={styles.evidenceLabel}>{engagement.evidence}</p>
                  <p className={styles.context}>{engagement.context}</p>
                  <h3>{engagement.title}</h3>
                  <p className={styles.summary}>{engagement.summary}</p>
                  <Link className={styles.caseLink} href={`/projects/${engagement.slug}`}>
                    Read the anonymized case study
                  </Link>
                </div>

                <div className={styles.engagementNarrative}>
                  <div>
                    <p className={styles.microLabel}>Operational challenge</p>
                    <p>{engagement.challenge}</p>
                  </div>

                  <div>
                    <p className={styles.microLabel}>Work delivered</p>
                    <ul className={styles.deliveryList}>
                      {engagement.delivery.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={styles.engagementProof}>
                  <SystemDiagram
                    label={`Anonymized system pattern for ${engagement.title}`}
                    diagram={engagement.diagram}
                  />
                  <ul className={styles.stackList} aria-label="Platforms and controls">
                    {engagement.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.capabilitySection} aria-labelledby="capabilities-title">
        <div className={styles.shell}>
          <header className={styles.sectionIntro}>
            <div>
              <p className={styles.sectionLabel}>Capability coverage</p>
              <h2 id="capabilities-title" className={styles.sectionTitle}>
                One partner across the connected system.
              </h2>
            </div>
            <p className={styles.sectionCopy}>
              The goal is not to add more software. It is to decide what should
              happen, connect the right tools, and make ownership visible.
            </p>
          </header>

          <div className={styles.capabilityGrid}>
            {capabilities.map((capability) => (
              <article className={styles.capability} key={capability.title}>
                <h3>{capability.title}</h3>
                <p>{capability.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.proofSection} aria-labelledby="proof-title">
        <div className={`${styles.shell} ${styles.proofGrid}`}>
          <div>
            <p className={styles.sectionLabel}>Privacy-safe proof</p>
            <h2 id="proof-title" className={styles.sectionTitle}>
              The work can be credible without making a client uncomfortable.
            </h2>
          </div>

          <div className={styles.proofDetails}>
            <p>
              Public examples use anonymized architecture, workflow logic, and
              deliverable descriptions. A more relevant walkthrough can be
              discussed privately when the context and permissions are clear.
            </p>
            <dl className={styles.proofList}>
              <div>
                <dt>Public</dt>
                <dd>System maps, operating patterns, and non-sensitive scope</dd>
              </div>
              <div>
                <dt>Private</dt>
                <dd>Client records, live credentials, internal screens, and identifiers</dd>
              </div>
              <div>
                <dt>Measured claims</dt>
                <dd>Published only when the source and permission are available</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={`${styles.shell} ${styles.ctaPanel}`}>
          <div>
            <p className={styles.ctaLabel}>Have a disconnected operation?</p>
            <h2>Let&apos;s map what should be automated, connected, or simplified.</h2>
          </div>
          <Link className={styles.ctaLink} href={contactHref}>
            Request a systems conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
