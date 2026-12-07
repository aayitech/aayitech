import Link from "next/link";

import styles from "./approach-page.module.css";

const phases = [
  {
    name: "Diagnose and map",
    focus: "Understand the operation before choosing the automation.",
    work: [
      "Trace the current workflow, handoffs, exceptions, and sources of truth",
      "Clarify ownership, access, constraints, and the outcome that matters",
    ],
    deliverable: "A system map with a defined problem, scope, and priority order.",
    gate: "The team agrees on what should change and what should stay manual.",
  },
  {
    name: "Design the system",
    focus: "Turn the operating model into clear data and decision logic.",
    work: [
      "Define lifecycle stages, records, triggers, conditions, and system boundaries",
      "Select the CRM, n8n workflows, APIs, and controls that fit the job",
    ],
    deliverable: "Architecture, workflow logic, data mapping, and an implementation plan.",
    gate: "Inputs, outputs, ownership, privacy, and failure paths are understood.",
  },
  {
    name: "Build and connect",
    focus: "Implement the smallest reliable version of the complete flow.",
    work: [
      "Configure CRM structure, automations, integrations, notifications, and access",
      "Document decisions while the system is being built, not after the fact",
    ],
    deliverable: "A working connected flow in a controlled environment.",
    gate: "The core path works end to end with representative data.",
  },
  {
    name: "Validate and launch",
    focus: "Test the ordinary path, the awkward path, and the recovery path.",
    work: [
      "Check permissions, duplicates, retries, alerts, manual overrides, and reporting",
      "Run acceptance scenarios with the people responsible for the live operation",
    ],
    deliverable: "Test evidence, launch notes, and a clear rollback or fallback plan.",
    gate: "Owners know what success, failure, and intervention look like.",
  },
  {
    name: "Observe and improve",
    focus: "Make the system easier to operate as real usage reveals more context.",
    work: [
      "Review exceptions, workflow health, data quality, and adoption signals",
      "Refine rules, reporting, documentation, and the backlog for later phases",
    ],
    deliverable: "Handoff documentation, review notes, and prioritized improvements.",
    gate: "The system has an owner, a review rhythm, and a path for change.",
  },
];

const principles = [
  {
    title: "Privacy by default",
    detail:
      "Use the least access needed, keep sensitive records out of public proof, and define how credentials are handed over.",
  },
  {
    title: "Human control",
    detail:
      "Automation supports judgment. High-impact or uncertain actions can pause for review instead of silently continuing.",
  },
  {
    title: "Visible operation",
    detail:
      "Owners need to see what ran, what failed, what needs attention, and which system holds the trusted record.",
  },
  {
    title: "Maintainable handoff",
    detail:
      "Names, logic, dependencies, and recovery steps are documented so the system does not depend on memory.",
  },
];

const engagementFormats = [
  {
    title: "Systems blueprint",
    bestFor: "A process that feels manual, fragmented, or difficult to scope.",
    output: "Workflow map, risk notes, architecture direction, and a prioritized implementation plan.",
    collaboration: "Focused discovery with the people closest to the operation.",
  },
  {
    title: "Implementation",
    bestFor: "A defined CRM, automation, integration, or connected portal initiative.",
    output: "Configured systems, working workflows, validation, documentation, and handoff.",
    collaboration: "Regular decisions and reviews with a named business owner.",
  },
  {
    title: "Optimization and support",
    bestFor: "An existing system that needs clearer logic, reliability, or better reporting.",
    output: "Health review, targeted corrections, monitoring improvements, and an actionable backlog.",
    collaboration: "A review rhythm shaped around system activity and business priorities.",
  },
];

interface ApproachProps {
  contactHref?: string;
  projectsHref?: string;
}

export default function Approach({
  contactHref = "/ambreen/contact",
  projectsHref = "/ambreen/projects",
}: ApproachProps) {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="approach-title">
        <div className={`${styles.shell} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Implementation method</p>
            <h1 id="approach-title" className={styles.heroTitle}>
              From operational bottleneck to a system your team can run.
            </h1>
            <p className={styles.heroLead}>
              My approach connects process design, CRM architecture, automation,
              integration, validation, and handoff. The depth changes with the
              scope; the discipline around decisions and ownership stays visible.
            </p>

            <div className={styles.heroActions}>
              <Link className={styles.primaryLink} href={contactHref}>
                Request a systems blueprint
              </Link>
              <Link className={styles.secondaryLink} href={projectsHref}>
                Review selected work
              </Link>
            </div>
          </div>

          <aside className={styles.heroAside} aria-label="What the method keeps visible">
            <p className={styles.asideLabel}>Kept visible from the start</p>
            <ul>
              <li>
                <span>Business outcome</span>
                <p>What should become faster, clearer, or more dependable?</p>
              </li>
              <li>
                <span>System ownership</span>
                <p>Who reviews exceptions, approves change, and owns the record?</p>
              </li>
              <li>
                <span>Failure and fallback</span>
                <p>What happens when data is missing or an integration does not run?</p>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className={styles.processSection} aria-labelledby="process-title">
        <div className={styles.shell}>
          <header className={styles.sectionIntro}>
            <div>
              <p className={styles.sectionLabel}>The delivery path</p>
              <h2 id="process-title" className={styles.sectionTitle}>
                Five phases, with a decision gate at each handoff.
              </h2>
            </div>
            <p className={styles.sectionCopy}>
              These phases are a working model, not a fixed timetable. A focused
              CRM correction and a multi-system implementation use different
              levels of depth.
            </p>
          </header>

          <div className={styles.phaseHeader} aria-hidden="true">
            <span>Phase and focus</span>
            <span>Work inside the phase</span>
            <span>Deliverable</span>
            <span>Decision gate</span>
          </div>

          <div className={styles.phaseList}>
            {phases.map((phase) => (
              <article className={styles.phase} key={phase.name}>
                <div className={styles.phaseIdentity}>
                  <p className={styles.phaseName}>{phase.name}</p>
                  <p>{phase.focus}</p>
                </div>

                <div className={styles.phaseWork}>
                  <p className={styles.mobileColumnLabel}>Work inside the phase</p>
                  <ul>
                    {phase.work.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.phaseCell}>
                  <p className={styles.mobileColumnLabel}>Deliverable</p>
                  <p>{phase.deliverable}</p>
                </div>

                <div className={styles.phaseCell}>
                  <p className={styles.mobileColumnLabel}>Decision gate</p>
                  <p>{phase.gate}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.principlesSection} aria-labelledby="principles-title">
        <div className={styles.shell}>
          <header className={styles.sectionIntro}>
            <div>
              <p className={styles.sectionLabel}>Operating principles</p>
              <h2 id="principles-title" className={styles.sectionTitle}>
                Reliability is part of the design, not a final polish.
              </h2>
            </div>
            <p className={styles.sectionCopy}>
              A workflow can run successfully and still be difficult to own.
              These principles keep the implementation responsible and usable.
            </p>
          </header>

          <div className={styles.principlesGrid}>
            {principles.map((principle) => (
              <article className={styles.principle} key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.formatsSection} aria-labelledby="formats-title">
        <div className={styles.shell}>
          <header className={styles.sectionIntro}>
            <div>
              <p className={styles.sectionLabel}>Ways to work together</p>
              <h2 id="formats-title" className={styles.sectionTitle}>
                Start with the level of support the system needs now.
              </h2>
            </div>
            <p className={styles.sectionCopy}>
              Scope is shaped after discovery, so the engagement can stay focused
              instead of forcing every problem into the same package.
            </p>
          </header>

          <div className={styles.formatsGrid}>
            {engagementFormats.map((format) => (
              <article className={styles.format} key={format.title}>
                <h3>{format.title}</h3>
                <dl>
                  <div>
                    <dt>Best for</dt>
                    <dd>{format.bestFor}</dd>
                  </div>
                  <div>
                    <dt>Typical output</dt>
                    <dd>{format.output}</dd>
                  </div>
                  <div>
                    <dt>Collaboration</dt>
                    <dd>{format.collaboration}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={`${styles.shell} ${styles.ctaPanel}`}>
          <div>
            <p className={styles.ctaLabel}>Start with the operating problem</p>
            <h2>Bring the messy workflow. We&apos;ll turn it into a clear system brief.</h2>
          </div>
          <Link className={styles.ctaLink} href={contactHref}>
            Request a systems blueprint
          </Link>
        </div>
      </section>
    </div>
  );
}
