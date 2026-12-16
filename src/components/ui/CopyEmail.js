"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }) {
  const [status, setStatus] = useState("idle");
  const timer = useRef(/** @type {ReturnType<typeof setTimeout> | undefined} */ (undefined));
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 2400);
    } catch {
      setStatus("manual");
    }
  }

  const copied = status === "copied";
  const Icon = copied ? Check : Copy;
  return (
    <>
      <a href={"mailto:" + email}>{email}</a>
      <button type="button" onClick={copy}>
        <Icon size={17} aria-hidden="true" />
        <span role="status">{copied ? "Copied" : "Copy email"}</span>
      </button>
      {status === "manual" && (
        <span role="status" className="contact-fallback">
          Select the email address above to copy it manually.
        </span>
      )}
    </>
  );
}
