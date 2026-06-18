"use client";

import { useState } from "react";

const EMAIL = "20yuteo@gmail.com";

export function CopyEmailButton({
  className,
  label = "Copy Email",
}: {
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <button
      className={className}
      type="button"
      onClick={copyEmail}
      aria-live="polite"
      aria-label={copied ? "Email copied" : "Copy email address"}
    >
      {copied ? "Copied" : label}
    </button>
  );
}
