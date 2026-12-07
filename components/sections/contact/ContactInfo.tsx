import { ArrowUpRight, CalendarDays } from "lucide-react";

import { contactInfo, nextSteps } from "./contact.data";
import styles from "./contact.module.css";

export default function ContactInfo() {
  return (
    <aside className={styles.infoPanel} aria-labelledby="direct-contact-title">
      <div className={styles.infoIntro}>
        <p className={styles.panelLabel}>Prefer a direct conversation?</p>
        <h2 id="direct-contact-title">Book a focused systems call.</h2>
        <p>
          Use the calendar if it is easier to talk through the process, the
          tools involved, and the outcome you need.
        </p>
        <a
          href="https://calendar.app.google/kAnt9yvmMNWXwHQ29"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.calendarLink}
        >
          <CalendarDays aria-hidden="true" />
          Book a meeting
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <div className={styles.contactList} aria-label="Direct contact details">
        {contactInfo.map((item) => {
          const Icon = item.icon;
          const content = (
            <>
              <Icon aria-hidden="true" />
              <div className={styles.contactText}>
                <span>{item.title}</span>
                <strong>{item.value}</strong>
              </div>
            </>
          );

          if (!item.href) {
            return (
              <div key={item.id} className={styles.contactRow}>
                {content}
              </div>
            );
          }

          return (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className={styles.contactRow}
            >
              {content}
            </a>
          );
        })}
      </div>

      <div className={styles.nextSteps}>
        <p className={styles.panelLabel}>What happens next</p>
        <ol>
          {nextSteps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
