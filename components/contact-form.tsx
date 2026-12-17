"use client";

import { useState } from "react";
import { CopySimple, Check } from "@phosphor-icons/react";
import { org } from "@/lib/content";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

// The site is static, so the form opens the visitor's mail app with the message filled in.
// To collect messages without a mail app, point `action` at Formspree or a Google Form instead.
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "General");
    const message = String(data.get("message") ?? "").trim();
    const next: Errors = {};

    if (!name) next.name = "Add your name.";

    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter an email we can reply to.";

    if (message.length < 5) next.message = "Write a short message.";
    setErrors(next);

    if (Object.keys(next).length) return;

    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${org.email}?subject=${encodeURIComponent(`[${topic}] Message from ${name}`)}&body=${encodeURIComponent(body)}`;
  };

  const field = "mt-2 w-full rounded-xl border border-line bg-ink-2 px-4 py-3 text-text placeholder:text-muted/70 focus:border-gold focus:outline-none";

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="text-muted">Email the board directly</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <a href={`mailto:${org.email}`} className="display text-2xl break-all text-gold sm:text-3xl">
            {org.email}
          </a>
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(org.email).then(() => setCopied(true), () => setCopied(false))}
            aria-live="polite"
            className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-muted hover:text-text"
          >
            {copied ? <Check aria-hidden /> : <CopySimple aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <ul className="mt-10 grid gap-3 text-lg">
          <li>
            <a href={org.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
              Instagram, @_hsbse
            </a>
          </li>
          <li>
            <a href={org.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
              LinkedIn, harvardsbse
            </a>
          </li>
        </ul>
      </div>

      <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-[28px] border border-line bg-ink p-6 sm:p-9">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Name
            <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="err-name" />
            <span id="err-name" role="status" className="mt-1.5 block text-sm text-[#ff8a7a]">
              {errors.name}
            </span>
          </label>
          <label className="text-sm font-medium">
            Email
            <input name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="err-email" />
            <span id="err-email" role="status" className="mt-1.5 block text-sm text-[#ff8a7a]">
              {errors.email}
            </span>
          </label>
        </div>
        <label className="text-sm font-medium">
          I am reaching out about
          <select name="topic" className={field} defaultValue="Joining">
            <option>Joining</option>
            <option>Sponsorship</option>
            <option>Mentorship</option>
            <option>Alumni</option>
            <option>Something else</option>
          </select>
        </label>
        <label className="text-sm font-medium">
          Message
          <textarea name="message" rows={5} className={field} aria-invalid={!!errors.message} aria-describedby="err-message" />
          <span id="err-message" role="status" className="mt-1.5 block text-sm text-[#ff8a7a]">
            {errors.message}
          </span>
        </label>
        <button type="submit" className="w-fit rounded-full bg-gold px-7 py-3 font-semibold text-ink transition-transform active:scale-[0.98]">
          Send message
        </button>
        <p className="text-xs text-muted">Opens your email app with the message ready to send.</p>
      </form>
    </div>
  );
}
