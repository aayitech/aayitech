import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, LockKeyhole } from "lucide-react";

import { projects } from "@/components/sections/projects/projects.data";
import styles from "./project-detail.module.css";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return project
    ? {
        title: project.title,
        description: project.shortDescription,
        alternates: { canonical: `/projects/${project.slug}` },
      }
    : { title: "Project not found" };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>ANONYMIZED CASE STUDY · {project.category}</p>
              <h1>{project.title}</h1>
              <p className={styles.lead}>{project.description}</p>
              <div className={styles.projectMeta}>
                <div><span>Context</span><strong>{project.client}</strong></div>
                <div><span>Responsibility</span><strong>{project.role}</strong></div>
              </div>
              <div className={styles.actions}>
                <Link className={styles.primaryAction} href="/contact">Discuss a similar system</Link>
                <Link className={styles.secondaryAction} href="/projects">All project evidence</Link>
              </div>
            </div>

            <figure className={styles.systemFigure}>
              <Image
                src={project.image}
                alt={`Anonymized system diagram for ${project.title}`}
                width={1600}
                height={1000}
                priority
              />
              <figcaption>
                <LockKeyhole aria-hidden="true" />
                Synthetic diagram. No client screens or data are shown.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.story} aria-labelledby="story-title">
        <div className={styles.shell}>
          <div className={styles.storyIntro}>
            <p className={styles.eyebrow}>SYSTEM NARRATIVE</p>
            <h2 id="story-title">What the work involved</h2>
            <p>
              This public summary focuses on the operating problem, system
              decisions, and implementation responsibility. Confidential
              configuration and identifying details remain private.
            </p>
          </div>

          <div className={styles.storyRows}>
            <article><span>Context</span><p>{project.overview}</p></article>
            <article><span>Operational problem</span><p>{project.challenge}</p></article>
            <article><span>System designed</span><p>{project.solution}</p></article>
            <article>
              <span>What changed</span>
              <div>
                <p>{project.outcome}</p>
                <small>Outcome is described qualitatively; no unapproved client metrics are published.</small>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.delivery} aria-labelledby="delivery-title">
        <div className={styles.shell}>
          <div className={styles.deliveryGrid}>
            <div>
              <p className={styles.eyebrow}>DELIVERY SCOPE</p>
              <h2 id="delivery-title">Capabilities delivered</h2>
              <div className={styles.featureList}>
                {project.features.map((feature) => (
                  <span key={feature}><Check aria-hidden="true" />{feature}</span>
                ))}
              </div>
            </div>

            <div className={styles.techPanel}>
              <p className={styles.panelLabel}>PLATFORMS AND TECHNICAL LAYERS</p>
              <div className={styles.techList}>
                {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className={styles.privacyNote}>
                <LockKeyhole aria-hidden="true" />
                <div>
                  <strong>Private by design</strong>
                  <p>Detailed screens, credentials, records, and proprietary workflows are not published.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="project-cta-title">
        <div className={styles.shell}>
          <div>
            <p className={styles.eyebrow}>YOUR SYSTEM</p>
            <h2 id="project-cta-title">Need the same level of clarity in your operation?</h2>
          </div>
          <div>
            <p>Bring the bottleneck, disconnected tools, or CRM problem. I&apos;ll help map the right next step.</p>
            <Link className={styles.lightAction} href="/contact">Start with your workflow</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
