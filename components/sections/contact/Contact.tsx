import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import styles from "./contact.module.css";

export default function Contact() {
  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-title"
    >
      <div className={styles.container}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Contact</p>
          <h1 id="contact-title" className={styles.title}>
            Bring me the workflow that is slowing your team down.
          </h1>
          <p className={styles.lede}>
            Tell me what is still manual, disconnected, or difficult to see. I
            can help you define the right CRM architecture, automation,
            integration, or connected Next.js build.
          </p>
        </header>

        <div className={styles.layout}>
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
