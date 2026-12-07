import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Database,
  FileText,
  LayoutDashboard,
  LockKeyhole,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react";

import styles from "./home-refined.module.css";

export const metadata: Metadata = {
  title: "CRM & Automation Systems by Ambreen Fatima",
  description:
    "AAYI TECH designs CRM architecture, n8n workflows, integrations, reporting, and custom Next.js systems that reduce manual work.",
  alternates: { canonical: "/" },
};

const capabilities = [
  {
    icon: Database,
    label: "CRM foundation",
    title: "A CRM your team can actually operate",
    copy: "I structure HubSpot and GoHighLevel around your lifecycle, pipeline, ownership rules, follow-up, and reporting—not around a generic template.",
    includes: ["Architecture and cleanup", "Pipeline and lifecycle design", "Workflow and reporting setup"],
    href: "/services/crm-implementation",
  },
  {
    icon: Workflow,
    label: "Automation layer",
    title: "Workflows that move the work forward",
    copy: "I build n8n, Make, Zapier, and native CRM automations with clear triggers, conditions, approvals, exception paths, and human fallback.",
    includes: ["Process mapping", "Cross-tool orchestration", "Testing and monitoring"],
    href: "/services/workflow-automation",
  },
  {
    icon: Network,
    label: "Connected experience",
    title: "The integrations and interfaces that complete the system",
    copy: "When the standard tools stop short, I connect APIs and data or build a focused Next.js portal, dashboard, or customer flow around the operation.",
    includes: ["API and webhook integrations", "Data synchronization", "Portals and operational dashboards"],
    href: "/services",
  },
];

const systemPatterns = [
  {
    title: "Lead operations",
    copy: "Capture, qualify, assign, follow up, and surface the cases that need a person.",
    steps: ["Intake", "Rules", "CRM", "Owner"],
  },
  {
    title: "Customer handoff",
    copy: "Move a closed opportunity into onboarding without rebuilding the same information.",
    steps: ["Won deal", "n8n", "Workspace", "Delivery"],
  },
  {
    title: "Operational visibility",
    copy: "Bring workflow state, exceptions, and reporting into one dependable view.",
    steps: ["Systems", "Sync", "Signals", "Report"],
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <a className={styles.skipLink} href="#main-content">
        Skip to main content
      </a>

      <section className={styles.hero} id="main-content">
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>CRM · AUTOMATION · CONNECTED SYSTEMS</p>
              <h1>
                Your CRM, automations, and operations—designed as one system.
              </h1>
              <p className={styles.heroLead}>
                I&apos;m Ambreen Fatima. I map the process, architect the CRM,
                build the workflows, connect the tools, and create the custom
                web layer when your operation needs one.
              </p>
              <div className={styles.actions}>
                <Link className={styles.primaryAction} href="/contact">
                  Discuss your workflow
                </Link>
                <Link className={styles.secondaryAction} href="/services">
                  Explore services
                </Link>
              </div>
              <div className={styles.assurances} aria-label="How projects are delivered">
                <span><Check aria-hidden="true" /> Direct with Ambreen</span>
                <span><ShieldCheck aria-hidden="true" /> Privacy-conscious</span>
                <span><FileText aria-hidden="true" /> Documented handover</span>
              </div>
            </div>

            <div className={styles.systemCard} aria-label="Example connected business system">
              <div className={styles.systemCardHeader}>
                <div>
                  <span>OPERATING MODEL</span>
                  <strong>One connected customer journey</strong>
                </div>
                <small>Synthetic system view</small>
              </div>

              <div className={styles.systemDiagram}>
                <div className={styles.inputGroup}>
                  <div>Forms</div>
                  <div>Inbox</div>
                  <div>Calendar</div>
                </div>
                <div className={styles.flowLine} aria-hidden="true" />
                <div className={styles.coreNode}>
                  <Database aria-hidden="true" />
                  <span>CRM core</span>
                  <small>Data · ownership · lifecycle</small>
                </div>
                <div className={styles.branchLine} aria-hidden="true" />
                <div className={styles.outputGrid}>
                  <div>
                    <Workflow aria-hidden="true" />
                    <span>Automation</span>
                    <small>n8n · Make · native workflows</small>
                  </div>
                  <div>
                    <LayoutDashboard aria-hidden="true" />
                    <span>Visibility</span>
                    <small>Tasks · alerts · reporting</small>
                  </div>
                </div>
              </div>

              <div className={styles.systemCardFooter}>
                <span>Designed around the process</span>
                <span>Observable · documented · maintainable</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.platformRail} aria-label="Core platforms and capabilities">
        <div className={styles.shell}>
          <span>HubSpot</span>
          <span>GoHighLevel</span>
          <span>n8n</span>
          <span>Make</span>
          <span>APIs</span>
          <span>Next.js</span>
        </div>
      </div>

      <section className={styles.capabilities} aria-labelledby="capabilities-title">
        <div className={styles.shell}>
          <div className={styles.sectionIntro}>
            <div>
              <p className={styles.eyebrow}>END-TO-END SYSTEM OWNERSHIP</p>
              <h2 id="capabilities-title">Fewer handoffs. One accountable systems partner.</h2>
            </div>
            <p>
              The useful part is not one isolated automation. It is the
              architecture that keeps people, data, decisions, and customer
              moments moving in the same direction.
            </p>
          </div>

          <div className={styles.capabilityList}>
            {capabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <article className={styles.capabilityRow} key={capability.title}>
                  <div className={styles.capabilityLabel}>
                    <Icon aria-hidden="true" />
                    <span>{capability.label}</span>
                  </div>
                  <div className={styles.capabilityCopy}>
                    <h3>{capability.title}</h3>
                    <p>{capability.copy}</p>
                  </div>
                  <div className={styles.capabilityIncludes}>
                    {capability.includes.map((item) => (
                      <span key={item}><Check aria-hidden="true" />{item}</span>
                    ))}
                    <Link href={capability.href}>View this capability</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.proof} aria-labelledby="proof-title">
        <div className={styles.shell}>
          <div className={styles.proofIntro}>
            <div className={styles.proofIcon}><LockKeyhole aria-hidden="true" /></div>
            <div>
              <p className={styles.eyebrow}>PROOF WITHOUT EXPOSURE</p>
              <h2 id="proof-title">Client confidentiality should not weaken the portfolio.</h2>
            </div>
            <div className={styles.proofCopy}>
              <p>
                I show system thinking, implementation patterns, and delivery
                responsibility without publishing client data, private screens,
                or proprietary workflows.
              </p>
              <Link href="/projects">View anonymized project evidence</Link>
            </div>
          </div>

          <div className={styles.patternGrid}>
            {systemPatterns.map((pattern) => (
              <article className={styles.patternCard} key={pattern.title}>
                <span className={styles.patternLabel}>ANONYMIZED PATTERN</span>
                <h3>{pattern.title}</h3>
                <p>{pattern.copy}</p>
                <div className={styles.miniFlow} aria-label={`${pattern.title} system flow`}>
                  {pattern.steps.map((step) => <span key={step}>{step}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.profile} aria-labelledby="profile-title">
        <div className={styles.shell}>
          <div className={styles.profileGrid}>
            <div className={styles.profileImageWrap}>
              <Image
                src="/ambreen/ambreen-fatima.png"
                alt="Ambreen Fatima, CRM and automation systems specialist"
                fill
                sizes="(max-width: 800px) 90vw, 38vw"
                className={styles.profileImage}
              />
            </div>
            <div className={styles.profileCopy}>
              <p className={styles.eyebrow}>THE SPECIALIST BEHIND AAYI TECH</p>
              <h2 id="profile-title">The person designing your system is the person building it.</h2>
              <p className={styles.profileLead}>
                My work sits between operations and implementation: CRM
                architecture, automation, integration, reporting, data, and the
                web experiences that complete the workflow.
              </p>
              <p>
                You work with me directly from discovery through testing and
                handover. That keeps context intact and gives every decision a
                clear owner.
              </p>
              <div className={styles.profilePrinciples}>
                <span><Database aria-hidden="true" /> Business-first architecture</span>
                <span><Workflow aria-hidden="true" /> Practical automation</span>
                <span><ShieldCheck aria-hidden="true" /> Responsible access and delivery</span>
              </div>
              <Link className={styles.secondaryAction} href="/about">About Ambreen</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="final-title">
        <div className={styles.shell}>
          <div className={styles.finalCtaInner}>
            <div>
              <p className={styles.eyebrow}>START WITH THE BOTTLENECK</p>
              <h2 id="final-title">Tell me what your team should never have to do manually again.</h2>
            </div>
            <div>
              <p>
                I&apos;ll help you separate what should be automated, what should
                stay human, and how the whole system should connect.
              </p>
              <div className={styles.actions}>
                <Link className={styles.lightAction} href="/contact">Start the conversation</Link>
                <Link className={styles.lightSecondary} href="/approach">See how I work</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
