"use client";

import { useState } from "react";
import { ChevronDown, Send } from "lucide-react";

import { serviceOptions } from "./contact.data";
import styles from "./contact.module.css";

const initialFormData = {
  name: "",
  email: "",
  company: "",
  service: "HubSpot CRM Automation",
  message: "",
};

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState(initialFormData);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) setError("");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const honeypot = new FormData(form).get("website");

    if (typeof honeypot === "string" && honeypot.trim()) {
      setSuccess("Thank you—your project brief has been sent.");
      setError("");
      setFormData(initialFormData);
      form.reset();
      return;
    }

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send your project brief.");
      }

      setSuccess(
        "Thank you—your project brief has been sent. I’ll reply as soon as possible.",
      );
      setFormData(initialFormData);
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.formPanel} aria-labelledby="project-brief-title">
      <div className={styles.formHeader}>
        <p className={styles.panelLabel}>Project brief</p>
        <h2 id="project-brief-title">Share the context I should understand.</h2>
        <p>
          A short description is enough to begin. Fields marked required must
          be completed.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className={styles.form}
        aria-busy={loading}
      >
        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <label htmlFor="contact-name">
              Full name <span>Required</span>
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              maxLength={100}
              required
              placeholder="Your name"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-email">
              Email address <span>Required</span>
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              inputMode="email"
              maxLength={254}
              required
              placeholder="you@company.com"
            />
          </div>
        </div>

        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <label htmlFor="contact-company">
              Company <span>Optional</span>
            </label>
            <input
              id="contact-company"
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              autoComplete="organization"
              maxLength={120}
              placeholder="Company or team"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-service">Primary need</label>
            <div className={styles.selectWrap}>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
              >
                {serviceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-message">
            What needs to change? <span>Required</span>
          </label>
          <textarea
            id="contact-message"
            rows={7}
            name="message"
            value={formData.message}
            onChange={handleChange}
            maxLength={2000}
            required
            aria-describedby="contact-message-note"
            placeholder="Describe the current process, the tools involved, and the outcome you want."
          />
          <p id="contact-message-note" className={styles.fieldNote}>
            Please avoid sharing passwords, access keys, or sensitive customer
            data.
          </p>
        </div>

        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor="contact-website">
            Website
          </label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className={styles.statusRegion} aria-live="polite">
          {success ? (
            <p role="status" className={styles.successMessage}>
              {success}
            </p>
          ) : null}
          {error ? (
            <p role="alert" className={styles.errorMessage}>
              {error}
            </p>
          ) : null}
        </div>

        <button type="submit" disabled={loading} className={styles.submitButton}>
          <span>{loading ? "Sending project brief…" : "Send project brief"}</span>
          <Send aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
