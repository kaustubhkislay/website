"use client";

import { useEffect, useState } from "react";

const EMAIL = "kaustubh.kislay@gmail.com";
const linkClass = "text-accent underline underline-offset-4 hover:text-accent-hover hover:decoration-2";
const profiles = [
  { label: "github", href: "https://github.com/kaustubhkislay" },
  { label: "linkedin", href: "https://www.linkedin.com/in/kaustubh-kislay" },
  { label: "X", href: "https://x.com/kaustubhais" },
];

export function ContactBar() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timeout = setTimeout(() => setCopyStatus("idle"), 2000);
    return () => clearTimeout(timeout);
  }, [copyStatus]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <nav aria-label="Contact" className="relative mt-6 text-[15px] leading-7">
      {profiles.map(({ label, href }) => (
        <span key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{label}</a>
          <span aria-hidden="true"> / </span>
        </span>
      ))}
      <button type="button" onClick={copyEmail} title="Copy email address" className={`cursor-pointer ${linkClass}`}>
        email
      </button>
      <div role="status" className="absolute inset-x-0 top-full mt-1 text-sm">
        {copyStatus === "copied" && "Email address copied."}
        {copyStatus === "error" && <a className={linkClass} href={`mailto:${EMAIL}`}>{EMAIL}</a>}
      </div>
    </nav>
  );
}
