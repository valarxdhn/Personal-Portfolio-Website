"use client";

import { useState, useEffect } from "react";
import { Send, Mail, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { personalData } from "@/data/personal";

export default function ContactForm() {
  const [mode, setMode] = useState("checking");
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    fetch("/api/contact", { cache: "no-store", signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => active && setMode(data?.mode === "local" ? "local" : data?.configured ? "email" : "draft"))
      .catch(() => active && setMode("draft"))
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: "",
  });

  const [errors, setErrors] = useState(/** @type {Partial<typeof formData>} */ ({}));
  const [status, setStatus] = useState("idle");
  useEffect(() => {
    function prepareRequest() {
      if (window.location.hash !== "#resume-request") return;
      setFormData(current => {
        if (current.subject.trim() || current.message.trim()) return current;
        return {
          ...current,
          subject: "Resume request",
          message: "Hi Dhanush, could you please send me a copy of your resume?",
        };
      });
      setErrors(({ name, email }) => ({ name, email }));
      setStatus(current => current === "loading" ? current : "idle");
    }
    prepareRequest();
    window.addEventListener("hashchange", prepareRequest);
    return () => window.removeEventListener("hashchange", prepareRequest);
  }, []);

  const contactEmail = personalData.email || "dhanushmk95@gmail.com";

  const draftUrl = () => {
    const { name, email, subject, message } = formData;
    const body = encodeURIComponent(message + "\n\n" + name + " · " + email);
    return "mailto:" + contactEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + body;
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Full name (at least 2 characters) is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please provide a valid email address.";
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = "Subject (at least 3 characters) is required.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message content is required.";
    } else if (formData.message.trim().length < 15) {
      newErrors.message = "Message must be at least 15 characters.";
    }

    setErrors(newErrors);
    const first = Object.keys(newErrors)[0];
    if (first) document.getElementById("contact-" + first)?.focus();
    return !first;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (status !== "idle") setStatus("idle");
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === "loading" || formData.botcheck || !validate()) {
      return;
    }

    if (mode === "checking") return;
    if (mode === "draft") {
      setStatus("draft");
      window.location.href = draftUrl();
      return;
    }
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: AbortSignal.timeout(15000),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus(data.mode === "local" ? "saved" : "success");
        setFormData({ name: "", email: "", subject: "", message: "", botcheck: "" });
      } else {
        setStatus(response.status === 429 ? "limited" : "error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form id="resume-request"
      onSubmit={handleSubmit}
      noValidate
      className="card"
      style={{
        padding: "var(--space-8)",
        background: "var(--bg-secondary)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
      }}
    >
      {/* Honeypot field (hidden from real users) */}
      <input
        type="text"
        name="botcheck"
        value={formData.botcheck}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        style={{ display: "none" }}
        aria-hidden="true"
      />

      {/* Name Input */}
      <div style={{ marginBottom: "var(--space-4)" }}>
        <label
          htmlFor="contact-name"
          style={{
            display: "block",
            fontSize: "var(--text-xs)",
            fontWeight: 600,
            color: "var(--text-secondary)",
            marginBottom: "var(--space-2)",
          }}
        >
          Your Name <span style={{ color: "var(--accent)" }}>*</span>
        </label>
        <input
          id="contact-name"
          aria-describedby={errors.name ? "error-name" : undefined} autoComplete="name"
          name="name"
          maxLength={100}
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Alex Chen"
          aria-invalid={errors.name ? "true" : "false"}
          disabled={status === "loading"}
          required
          style={{
            width: "100%",
            padding: "0.75rem 1rem",
            backgroundColor: "var(--bg-tertiary)",
            border: errors.name ? "1px solid var(--status-danger)" : "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            color: "var(--text-primary)",
            fontSize: "var(--text-sm)",
            outline: "none",
            transition: "border-color var(--transition-fast)",
          }}
        />
        {errors.name && (
          <span role="alert" id="error-name" style={{ color: "var(--status-danger)", fontSize: "var(--text-xs)", marginTop: "4px", display: "block" }}>
            {errors.name}
          </span>
        )}
      </div>

      {/* Email Input */}
      <div style={{ marginBottom: "var(--space-4)" }}>
        <label
          htmlFor="contact-email"
          style={{
            display: "block",
            fontSize: "var(--text-xs)",
            fontWeight: 600,
            color: "var(--text-secondary)",
            marginBottom: "var(--space-2)",
          }}
        >
          Your Email Address <span style={{ color: "var(--accent)" }}>*</span>
        </label>
        <input
          id="contact-email"
          aria-describedby={errors.email ? "error-email" : undefined} autoComplete="email"
          name="email"
          maxLength={120}
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your.email@example.com"
          aria-invalid={errors.email ? "true" : "false"}
          disabled={status === "loading"}
          required
          style={{
            width: "100%",
            padding: "0.75rem 1rem",
            backgroundColor: "var(--bg-tertiary)",
            border: errors.email ? "1px solid var(--status-danger)" : "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            color: "var(--text-primary)",
            fontSize: "var(--text-sm)",
            outline: "none",
            transition: "border-color var(--transition-fast)",
          }}
        />
        {errors.email && (
          <span role="alert" id="error-email" style={{ color: "var(--status-danger)", fontSize: "var(--text-xs)", marginTop: "4px", display: "block" }}>
            {errors.email}
          </span>
        )}
      </div>

      {/* Subject Input */}
      <div style={{ marginBottom: "var(--space-4)" }}>
        <label
          htmlFor="contact-subject"
          style={{
            display: "block",
            fontSize: "var(--text-xs)",
            fontWeight: 600,
            color: "var(--text-secondary)",
            marginBottom: "var(--space-2)",
          }}
        >
          Subject <span style={{ color: "var(--accent)" }}>*</span>
        </label>
        <input
          id="contact-subject"
          aria-describedby={errors.subject ? "error-subject" : undefined}
          name="subject"
          maxLength={150}
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder="What is your message about?"
          aria-invalid={errors.subject ? "true" : "false"}
          disabled={status === "loading"}
          required
          style={{
            width: "100%",
            padding: "0.75rem 1rem",
            backgroundColor: "var(--bg-tertiary)",
            border: errors.subject ? "1px solid var(--status-danger)" : "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            color: "var(--text-primary)",
            fontSize: "var(--text-sm)",
            outline: "none",
            transition: "border-color var(--transition-fast)",
          }}
        />
        {errors.subject && (
          <span role="alert" id="error-subject" style={{ color: "var(--status-danger)", fontSize: "var(--text-xs)", marginTop: "4px", display: "block" }}>
            {errors.subject}
          </span>
        )}
      </div>

      {/* Message Input */}
      <div style={{ marginBottom: "var(--space-6)" }}>
        <label
          htmlFor="contact-message"
          style={{
            display: "block",
            fontSize: "var(--text-xs)",
            fontWeight: 600,
            color: "var(--text-secondary)",
            marginBottom: "var(--space-2)",
          }}
        >
          Message <span style={{ color: "var(--accent)" }}>*</span>
        </label>
        <textarea
          id="contact-message"
          aria-describedby={errors.message ? "error-message" : undefined}
          name="message"
          maxLength={3000}
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your message here"
          aria-invalid={errors.message ? "true" : "false"}
          disabled={status === "loading"}
          required
          style={{
            width: "100%",
            padding: "0.75rem 1rem",
            backgroundColor: "var(--bg-tertiary)",
            border: errors.message ? "1px solid var(--status-danger)" : "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            color: "var(--text-primary)",
            fontSize: "var(--text-sm)",
            fontFamily: "inherit",
            resize: "vertical",
            outline: "none",
            transition: "border-color var(--transition-fast)",
          }}
        />
        {errors.message && (
          <span role="alert" id="error-message" style={{ color: "var(--status-danger)", fontSize: "var(--text-xs)", marginTop: "4px", display: "block" }}>
            {errors.message}
          </span>
        )}
      </div>

      {mode === "local" && status !== "saved" && (
        <p className="contact-note" id="local-note">Local preview. Messages are saved on this computer only.</p>
      )}
      <div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "loading" || mode === "checking"}
          aria-describedby={mode === "local" && status !== "saved" ? "local-note" : undefined}
          style={{ width: "100%", gap: "var(--space-2)" }}
        >
          {status === "loading" ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              <span>Sending your message...</span>
            </>
          ) : (
            <>
              <Send size={18} aria-hidden="true" />
              <span>{mode === "draft" ? "Open email draft" : "Send Message"}</span>
            </>
          )}
        </Button>
      </div>
      <div role="status" className="contact-result">
        {status === "draft" && (
          <span>
            Review and send the draft in your email app. If it didn’t open, copy your message
            above and email it to <a href={draftUrl()}>{contactEmail}</a>.
          </span>
        )}
        {(status === "saved" || status === "success") && (
          <><CheckCircle2 size={18} aria-hidden="true" />
            {status === "saved" ? "Saved to the local inbox. No email was sent." : "Thanks, your message was submitted."}
          </>
        )}
      </div>
      {(status === "error" || status === "limited") && (
        <div role="alert" className="contact-result">
          <AlertCircle size={18} aria-hidden="true" />
          <div>
            {status === "limited" ? "Please wait a minute before trying again." : "Submission could not be confirmed. Your message is still here."}
            {" "}<a href={draftUrl()}><Mail size={14} aria-hidden="true" /> Open email draft</a>
          </div>
        </div>
      )}
    </form>
  );
}
