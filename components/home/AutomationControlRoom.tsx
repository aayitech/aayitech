"use client";

import { useEffect, useState } from "react";
import {
  Bot,
  Check,
  Database,
  FileInput,
  Gauge,
  GitBranch,
  MailCheck,
  Network,
  Radar,
  UserRoundCheck,
} from "lucide-react";

import styles from "./automation-control-room.module.css";

const steps = [
  {
    label: "Capture",
    title: "New lead captured",
    route: "Website form → CRM",
    detail: "Contact, consent, source, and campaign context enter the system once.",
    icon: FileInput,
  },
  {
    label: "Enrich",
    title: "Context added",
    route: "CRM → enrichment",
    detail: "Company data and source context are normalized before the team sees the record.",
    icon: Database,
  },
  {
    label: "Qualify",
    title: "Fit evaluated",
    route: "Rules + AI support",
    detail: "Clear rules score the opportunity while AI supports structured summaries.",
    icon: Bot,
  },
  {
    label: "Route",
    title: "Owner assigned",
    route: "Decision → pipeline",
    detail: "Region, service, value, and capacity determine the owner and next stage.",
    icon: GitBranch,
  },
  {
    label: "Follow up",
    title: "Response queued",
    route: "Email + task sequence",
    detail: "The right message, reminder, and task are created without a manual handoff.",
    icon: MailCheck,
  },
  {
    label: "Report",
    title: "Visibility updated",
    route: "CRM → live dashboard",
    detail: "Pipeline, response time, and workflow exceptions stay visible to the team.",
    icon: Gauge,
  },
] as const;

const platformTags = ["HUBSPOT / GHL", "N8N", "APIS", "AI", "NEXT.JS"];

type AutomationControlRoomProps = {
  compact?: boolean;
};

export default function AutomationControlRoom({ compact = false }: AutomationControlRoomProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const current = steps[activeStep];
  const CurrentIcon = current.icon;

  return (
    <div className={`${styles.console} ${compact ? styles.compact : ""}`}>
      <div className={styles.chrome}>
        <div className={styles.windowDots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className={styles.consoleTitle}>
          <Radar size={14} aria-hidden="true" />
          AUTOMATION CONTROL ROOM
        </div>
        <div className={styles.status}>
          <span />
          SYSTEM ONLINE
        </div>
      </div>

      <div className={styles.demoNotice}>
        <span>ILLUSTRATIVE WORKFLOW</span>
        <span>SYNTHETIC DATA / SAFE TO EXPLORE</span>
      </div>

      <div className={styles.flow} aria-label="Automation workflow stages">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === activeStep;
          const isComplete = index < activeStep;

          return (
            <button
              className={`${styles.flowStep} ${isActive ? styles.active : ""} ${isComplete ? styles.complete : ""}`}
              type="button"
              key={step.label}
              onClick={() => setActiveStep(index)}
              aria-pressed={isActive}
              aria-label={`View ${step.label} stage`}
            >
              <span className={styles.nodeIcon}>
                {isComplete ? <Check size={16} /> : <Icon size={16} />}
              </span>
              <span className={styles.nodeLabel}>{step.label}</span>
              {index < steps.length - 1 && <i aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <div className={styles.progressTrack} aria-hidden="true">
        <span style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }} />
      </div>

      <div className={styles.workspace} aria-live="polite">
        <div className={styles.currentStep}>
          <div className={styles.stepMeta}>
            <span>ACTIVE NODE / 0{activeStep + 1}</span>
            <span>RUN #AAYI-1048</span>
          </div>
          <div className={styles.stepTitleRow}>
            <div className={styles.currentIcon}><CurrentIcon size={22} /></div>
            <div>
              <p>{current.route}</p>
              <h3>{current.title}</h3>
            </div>
          </div>
          <p className={styles.stepDetail}>{current.detail}</p>

          <div className={styles.recordGrid}>
            <div><span>RECORD</span><b>LEAD-1048</b></div>
            <div><span>WORKFLOW</span><b>Lead intake v3</b></div>
            <div><span>STATE</span><b className={styles.successText}>Healthy</b></div>
          </div>
        </div>

        <div className={styles.executionLog}>
          <div className={styles.logHeader}>
            <span>EXECUTION LOG</span>
            <Network size={15} />
          </div>
          <div className={styles.logRows}>
            {steps.map((step, index) => {
              const state = index < activeStep ? "done" : index === activeStep ? "running" : "waiting";
              return (
                <div className={styles.logRow} key={step.label} data-state={state}>
                  <span className={styles.logIndicator} />
                  <span>{step.label}</span>
                  <span>{state === "done" ? "Complete" : state === "running" ? "Processing" : "Waiting"}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className={styles.consoleFooter}>
        <div className={styles.owner}>
          <UserRoundCheck size={15} />
          DESIGNED + BUILT BY AAYI TECH
        </div>
        <div className={styles.platforms}>
          {platformTags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </div>
  );
}
