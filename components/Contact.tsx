"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState("Copy email");
  return (
    <button type="button" className="btn" onClick={async () => {
      try { await navigator.clipboard.writeText(email); setState("Copied"); }
      catch { setState("Select the address to copy"); }
      setTimeout(() => setState("Copy email"), 2500);
    }}>
      {state === "Copied" ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
      <span aria-live="polite">{state}</span>
    </button>
  );
}

export function ContactForm({ email }: { email: string }) {
  return (
    <form className="grid gap-4" onSubmit={(e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      const subject = `Portfolio enquiry from ${d.get("name")}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(String(d.get("message")))}`;
    }}>
      <label className="grid gap-1.5 text-sm">Your name<input name="name" required autoComplete="name" className="field" /></label>
      <label className="grid gap-1.5 text-sm">Message<textarea name="message" required rows={5} className="field" /></label>
      <button className="btn btn-primary justify-self-start">Open in email app</button>
      <p className="text-xs text-muted">This opens a draft in your email app. Nothing is sent or stored by this site.</p>
    </form>
  );
}
