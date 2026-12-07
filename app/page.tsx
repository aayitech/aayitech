import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Blocks,
  Bot,
  Braces,
  Check,
  CircleDot,
  Database,
  Fingerprint,
  Gauge,
  Layers3,
  LockKeyhole,
  MessagesSquare,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

import AutomationControlRoom from "@/components/home/AutomationControlRoom";
import styles from "./home-premium.module.css";

export const metadata: Metadata = {
  title: "Business Automation, Built End to End",
  description:
    "Ambreen Fatima designs CRM systems, n8n automations, integrations, dashboards, and Next.js portals that turn scattered business tools into one dependable operation.",
};

const ownershipLayers = [
  {
    icon: Search,
    label: "01 / DIAGNOSE",
    title: "Process & automation strategy",
    copy: "I map the real handoffs, delays, duplicate work, and decisions before choosing what to automate.",
    tools: "Process maps · system audit · automation blueprint",
  },
  {
    icon: Database,
    label: "02 / ORGANIZE",
    title: "CRM architecture",
    copy: "HubSpot and GoHighLevel are shaped around your lifecycle, pipeline, ownership, and reporting needs.",
    tools: "HubSpot · GoHighLevel · data migration · reporting",
  },
  {
    icon: Workflow,
    label: "03 / ORCHESTRATE",
    title: "Workflow automation",
    copy: "Triggers, conditions, approvals, follow-up, and exception paths run consistently across your tools.",
    tools: "n8n · Make · Zapier · native CRM workflows",
  },
  {
    icon: Network,
    label: "04 / CONNECT",
    title: "Integrations & data flow",
    copy: "Forms, calendars, email, outreach, databases, and internal tools share the right information at the right time.",
    tools: "APIs · webhooks · databases · data sync",
  },
  {
    icon: Bot,
    label: "05 / AUGMENT",
    title: "AI operations",
    copy: "Practical AI supports qualification, summaries, routing, and team decisions inside controlled workflows.",
    tools: "AI assistants · enrichment · structured outputs",
  },
  {
    icon: Braces,
    label: "06 / EXPERIENCE",
    title: "Portals, dashboards & web",
    copy: "When off-the-shelf screens stop short, I build the customer or team experience that completes the system.",
    tools: "Next.js · dashboards · portals · conversion flows",
  },
];

const proofPatterns = [
  {
    type: "LEAD OPERATIONS",
    title: "Lead-to-appointment engine",
    copy: "Capture, enrich, qualify, assign, follow up, and surface exceptions without rebuilding the same task in five tools.",
    stack: ["Form", "n8n", "CRM", "Calendar", "Dashboard"],
  },
  {
    type: "CRM OPERATIONS",
    title: "Lifecycle & pipeline system",
    copy: "A clean data model, stage rules, ownership, reminders, and reporting that make the pipeline trustworthy.",
    stack: ["HubSpot / GHL", "Lifecycle", "Routing", "Tasks", "Reports"],
  },
  {
    type: "SERVICE OPERATIONS",
    title: "Cross-tool handoff workflow",
    copy: "Move a won deal into onboarding, create the right records, notify the team, and keep progress visible.",
    stack: ["CRM", "API", "Workspace", "Delivery", "Alerts"],
  },
];

const engagementPaths = [
  {
    tag: "START HERE",
    title: "Automation Audit",
    copy: "Find the highest-value bottlenecks, failure points, and quick wins across your current process and tools.",
    deliverable: "You receive a prioritized automation blueprint.",
  },
  {
    tag: "BUILD",
    title: "Connected Systems Build",
    copy: "Design and implement the CRM, workflows, integrations, reporting, and custom interfaces as one system.",
    deliverable: "You receive a tested, documented operating system.",
    featured: true,
  },
  {
    tag: "IMPROVE",
    title: "Ongoing Automation Partner",
    copy: "Monitor, troubleshoot, extend, and optimize the system as your process, team, and volume evolve.",
    deliverable: "You receive continuity without another handoff.",
  },
];

const toolchain = [
  "HubSpot",
  "GoHighLevel",
  "n8n",
  "Make",
  "Zapier",
  "APIs",
  "AI",
  "Next.js",
];

export default function Home() {
  return (
    <main className={styles.page}>
      <a className={styles.skipLink} href="#main-content">
        Skip to main content
      </a>

      <section className={styles.hero} id="main-content">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              <span className={styles.liveDot} />
              AAYI TECH / AUTOMATION SYSTEMS ARCHITECT
            </div>

            <h1>
              Your business should run
              <span>without you chasing every step.</span>
            </h1>

            <p className={styles.heroLead}>
              I design and build the CRM, n8n workflows, integrations,
              dashboards, AI-assisted operations, and customer portals that
              turn scattered tools into one dependable system.
            </p>

            <div className={styles.heroActions}>
              <Link className={styles.primaryAction} href="/contact">
                <Sparkles size={18} aria-hidden="true" />
                Find what to automate
              </Link>
              <Link className={styles.secondaryAction} href="#system">
                <Layers3 size={18} aria-hidden="true" />
                Explore the system
              </Link>
            </div>

            <div className={styles.heroAssurances} aria-label="Engagement assurances">
              <span><Check size={15} /> Direct with Ambreen</span>
              <span><ShieldCheck size={15} /> NDA-friendly</span>
              <span><Fingerprint size={15} /> Built + documented</span>
            </div>
          </div>

          <div className={styles.heroConsole}>
            <AutomationControlRoom compact />
          </div>
        </div>

        <div className={styles.toolRail} aria-label="Core platforms and capabilities">
          <span className={styles.toolRailLabel}>SYSTEM STACK</span>
          <div className={styles.toolRailItems}>
            {toolchain.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.manifesto} aria-labelledby="manifesto-title">
        <div className={styles.sectionNumber}>01 / THE PROMISE</div>
        <div className={styles.manifestoCopy}>
          <p className={styles.kicker}>ONE SYSTEMS PARTNER</p>
          <h2 id="manifesto-title">
            Strategy, CRM, automation, integrations, and the custom web layer—
            <em>designed together.</em>
          </h2>
        </div>
        <div className={styles.manifestoAside}>
          <p>
            You should not need one person for strategy, another for CRM, a
            third for automation, and someone else to make the portal work.
          </p>
          <p>
            You work directly with the specialist mapping the process,
            architecting the system, building the workflows, and testing every
            handoff.
          </p>
        </div>
      </section>

      <section className={styles.ownership} id="expertise" aria-labelledby="ownership-title">
        <div className={styles.sectionIntro}>
          <div>
            <p className={styles.kicker}>END-TO-END OWNERSHIP</p>
            <h2 id="ownership-title">Everything between a lead and a clean operation.</h2>
          </div>
          <p>
            The value is not one isolated automation. It is the architecture
            that keeps data, decisions, people, and customer moments moving in
            the same direction.
          </p>
        </div>

        <div className={styles.ownershipGrid}>
          {ownershipLayers.map((layer) => {
            const Icon = layer.icon;
            return (
              <article className={styles.ownershipRow} key={layer.title}>
                <div className={styles.ownershipIndex}>{layer.label}</div>
                <div className={styles.ownershipIcon}><Icon size={22} /></div>
                <div className={styles.ownershipBody}>
                  <h3>{layer.title}</h3>
                  <p>{layer.copy}</p>
                </div>
                <div className={styles.ownershipTools}>{layer.tools}</div>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.systemSection} id="system" aria-labelledby="system-title">
        <div className={styles.systemHeader}>
          <div>
            <p className={styles.kicker}>LIVE SYSTEM VIEW</p>
            <h2 id="system-title">See the work move, not just the tools.</h2>
          </div>
          <div className={styles.systemNote}>
            <CircleDot size={17} />
            Interactive demonstration using synthetic data
          </div>
        </div>
        <AutomationControlRoom />
      </section>

      <section className={styles.proofSection} id="proof" aria-labelledby="proof-title">
        <div className={styles.proofLead}>
          <div className={styles.sectionNumber}>02 / PROOF WITHOUT EXPOSURE</div>
          <div className={styles.proofLeadIcon}><LockKeyhole size={28} /></div>
          <p className={styles.kicker}>PRIVATE BY DESIGN</p>
          <h2 id="proof-title">Serious systems work is often confidential.</h2>
          <p>
            I can show the architecture, decisions, and implementation quality
            without publishing client data, internal screens, or proprietary
            workflows. Qualified prospects can request a private walkthrough.
          </p>
          <Link className={styles.textLink} href="/contact">
            Request a private walkthrough
          </Link>
        </div>

        <div className={styles.proofPatterns}>
          {proofPatterns.map((pattern) => (
            <article className={styles.pattern} key={pattern.title}>
              <div className={styles.patternTop}>
                <span>{pattern.type}</span>
                <span>ANONYMIZED PATTERN</span>
              </div>
              <h3>{pattern.title}</h3>
              <p>{pattern.copy}</p>
              <div className={styles.patternStack}>
                {pattern.stack.map((item, index) => (
                  <span key={item}>
                    {index > 0 && <i aria-hidden="true" />}
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.engagement} id="process" aria-labelledby="engagement-title">
        <div className={styles.sectionIntro}>
          <div>
            <p className={styles.kicker}>HOW WE CAN WORK</p>
            <h2 id="engagement-title">Start with clarity. Build what matters. Keep improving.</h2>
          </div>
          <p>
            Every engagement is scoped around the operational change you need,
            with realistic testing, clean ownership, and documentation your
            team can actually use.
          </p>
        </div>

        <div className={styles.engagementGrid}>
          {engagementPaths.map((path) => (
            <article
              className={`${styles.engagementCard} ${path.featured ? styles.engagementFeatured : ""}`}
              key={path.title}
            >
              <span className={styles.engagementTag}>{path.tag}</span>
              <h3>{path.title}</h3>
              <p>{path.copy}</p>
              <div className={styles.deliverable}>
                <Check size={17} />
                {path.deliverable}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.about} id="about" aria-labelledby="about-title">
        <div className={styles.aboutImageWrap}>
          <div className={styles.aboutImageFrame}>
            <Image
              src="/ambreen/ambreen-fatima.png"
              alt="Ambreen Fatima, CRM and automation systems specialist"
              fill
              sizes="(max-width: 900px) 88vw, 38vw"
              className={styles.aboutImage}
            />
            <div className={styles.aboutImageOverlay} />
            <div className={styles.aboutImageLabel}>
              <span>AMBREEN FATIMA</span>
              <small>PAKISTAN / WORKING GLOBALLY</small>
            </div>
          </div>
          <div className={styles.profileBadge}>
            <Gauge size={19} />
            Systems thinker. Hands-on builder.
          </div>
        </div>

        <div className={styles.aboutCopy}>
          <p className={styles.kicker}>THE SPECIALIST BEHIND AAYI TECH</p>
          <h2 id="about-title">The person designing the system is the person building it.</h2>
          <p className={styles.aboutLead}>
            I&apos;m Ambreen Fatima, a CRM and automation specialist focused on
            turning manual business processes into practical, connected
            systems.
          </p>
          <p>
            My work sits where operations and implementation meet: HubSpot,
            GoHighLevel, n8n, integrations, data, reporting, and the Next.js
            experiences that complete the workflow. That means fewer handoffs,
            faster decisions, and one clear owner from blueprint to launch.
          </p>

          <div className={styles.aboutPrinciples}>
            <div><Blocks size={20} /><span><b>Business-first architecture</b>Tools follow the process, not the other way around.</span></div>
            <div><MessagesSquare size={20} /><span><b>Direct communication</b>You work with me, not through layers of account management.</span></div>
            <div><ShieldCheck size={20} /><span><b>Responsible delivery</b>Secure access, realistic QA, documentation, and handoff.</span></div>
          </div>

          <div className={styles.aboutActions}>
            <Link className={styles.darkAction} href="/about">More about my approach</Link>
            <Link className={styles.textLinkDark} href="/services">Explore all services</Link>
          </div>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="final-cta-title">
        <div className={styles.finalCtaGrid} aria-hidden="true" />
        <div className={styles.finalCtaContent}>
          <span className={styles.ctaLabel}>YOUR NEXT SYSTEM STARTS WITH ONE BOTTLENECK</span>
          <h2 id="final-cta-title">Bring me the process your team never wants to do manually again.</h2>
          <p>
            I&apos;ll help you see what should be automated, what should stay human,
            and how to connect the whole operation without creating another mess.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryActionLight} href="/contact">
              <Sparkles size={18} />
              Get your automation blueprint
            </Link>
            <Link
              className={styles.secondaryActionLight}
              href="https://calendly.com/ambreen-f/30min"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a discovery call
            </Link>
          </div>
        </div>
        <div className={styles.ctaSignal} aria-hidden="true">
          <div><span /><span /><span /></div>
          <p>AAYI / AUTOMATION ONLINE</p>
        </div>
      </section>
    </main>
  );
}
