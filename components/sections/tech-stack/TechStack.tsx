import Link from "next/link";

import { techStack } from "./tech.data";
import styles from "./technologies-page.module.css";

function getCategory(name: string) {
  return techStack.find((category) => category.category === name);
}

const crm = getCategory("CRM & Business Systems");
const automation = getCategory("Automation & AI");
const backend = getCategory("Backend Development");
const frontend = getCategory("Frontend Development");
const infrastructure = getCategory("Infrastructure & DevOps");
const tools = getCategory("Tools & Platforms");

const architectureLayers = [
  {
    number: "01",
    signal: "Source of truth",
    title: "CRM core",
    description:
      "The operating record for contacts, companies, deals, lifecycle stages, ownership, and reporting.",
    capabilities: crm?.expertise ?? [],
    technologies: crm?.technologies.map(({ name }) => name) ?? [],
  },
  {
    number: "02",
    signal: "Move the work",
    title: "Automation & orchestration",
    description:
      "The workflow layer that routes information, coordinates follow-up, and removes repetitive handoffs.",
    capabilities: automation?.expertise ?? [],
    technologies: automation?.technologies.map(({ name }) => name) ?? [],
  },
  {
    number: "03",
    signal: "Connect the data",
    title: "Integration & data",
    description:
      "APIs, business logic, and data models keep platforms synchronized and reporting dependable.",
    capabilities:
      backend?.expertise.filter((item) =>
        [
          "REST APIs",
          "Database Design",
          "Business Logic",
          "API Integrations",
          "Authentication",
          "Role-Based Access",
        ].includes(item),
      ) ?? [],
    technologies: backend?.technologies.map(({ name }) => name) ?? [],
  },
  {
    number: "04",
    signal: "Present the system",
    title: "Next.js experience layer",
    description:
      "Focused portals, dashboards, and web interfaces put the connected system in front of the right user.",
    capabilities: frontend?.expertise ?? [],
    technologies: frontend?.technologies.map(({ name }) => name) ?? [],
  },
  {
    number: "05",
    signal: "Operate with confidence",
    title: "Infrastructure & delivery",
    description:
      "Deployment, domains, access, and delivery tooling keep the system maintainable after launch.",
    capabilities: [
      ...(infrastructure?.expertise ?? []),
      ...(tools?.expertise.filter((item) =>
        ["Version Control", "Testing", "Collaboration"].includes(item),
      ) ?? []),
    ],
    technologies: [
      ...(infrastructure?.technologies.map(({ name }) => name) ?? []),
      ...(tools?.technologies.map(({ name }) => name) ?? []),
    ],
  },
];

export default function TechStack() {
  return (
    <section className={styles.page} aria-labelledby="technologies-title">
      <div className={styles.container}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Technology / Systems architecture</p>
            <h1 id="technologies-title">
              A stack organised by responsibility, not trend.
            </h1>
            <p className={styles.intro}>
              Every tool has a defined job: hold the truth, move the work,
              connect the data, present the experience, or keep the system
              dependable after launch.
            </p>
          </div>

          <aside className={styles.sequenceKey} aria-label="System sequence">
            <p className={styles.keyLabel}>System sequence</p>
            <ol>
              {architectureLayers.map((layer) => (
                <li key={layer.number}>
                  <span>{layer.number}</span>
                  <p>{layer.signal}</p>
                </li>
              ))}
            </ol>
          </aside>
        </header>

        <section className={styles.matrixSection} aria-labelledby="matrix-title">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>Architecture matrix</p>
            <h2 id="matrix-title">Five layers. One connected business system.</h2>
            <p>
              The platform choices can change. The responsibility of each layer
              stays clear, which keeps the architecture easier to operate and
              extend.
            </p>
          </div>

          <ol className={styles.matrix}>
            {architectureLayers.map((layer) => (
              <li className={styles.layer} key={layer.number}>
                <div className={styles.layerRail}>
                  <span>{layer.number}</span>
                  <p>{layer.signal}</p>
                </div>

                <div className={styles.layerContent}>
                  <div className={styles.layerSummary}>
                    <p className={styles.columnLabel}>System layer</p>
                    <h3>{layer.title}</h3>
                    <p>{layer.description}</p>
                  </div>

                  <div className={styles.layerColumn}>
                    <p className={styles.columnLabel}>Responsibilities</p>
                    <ul>
                      {layer.capabilities.map((capability) => (
                        <li key={capability}>{capability}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.layerColumn}>
                    <p className={styles.columnLabel}>Platforms & tools</p>
                    <p className={styles.technologyLine}>
                      {layer.technologies.join(" · ")}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.principle} aria-labelledby="principle-title">
          <div>
            <p className={styles.eyebrow}>Selection principle</p>
            <h2 id="principle-title">
              Use the smallest stack that makes the system dependable.
            </h2>
            <p>
              Technology should reduce operating complexity. The right choice is
              the one your workflow needs, your team can own, and the next layer
              can connect to cleanly.
            </p>
          </div>
          <Link className={styles.ctaLink} href="/contact">
            Plan the architecture
          </Link>
        </section>
      </div>
    </section>
  );
}
