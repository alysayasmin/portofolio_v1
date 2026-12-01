"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

// Form ini belum butuh backend: saat dikirim, aplikasi email klien terbuka
// dengan isi brief yang sudah terisi. Nanti bisa diganti ke Formspree / Resend.
const recipient = "alysayasmin.1505@gmail.com";

const projectTypes = ["Personal portfolio", "Landing page", "Company profile", "Online store / catalog", "Other"];
const budgets = ["< Rp 1.000.000", "Rp 1.000.000 – 3.000.000", "Rp 3.000.000 – 5.000.000", "> Rp 5.000.000", "Not sure yet"];
const timelines = ["< 2 weeks", "2–4 weeks", "1–2 months", "Flexible"];

const fieldClass =
  "mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus-visible:ring-2 focus-visible:ring-zinc-950/10 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-zinc-50";
const labelClass = "block text-sm font-medium";

export function CommissionForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim() || "-";

    const subject = `Commission request: ${get("projectType")} — ${get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Project type: ${get("projectType")}`,
      `Budget: ${get("budget")}`,
      `Timeline: ${get("timeline")}`,
      `References: ${get("references")}`,
      "",
      "Project details:",
      get("details"),
    ].join("\n");

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-[2rem] border border-zinc-200 p-8 dark:border-zinc-800" role="status">
        <CheckCircle2 className="size-8 text-emerald-500" aria-hidden />
        <h2 className="text-2xl font-semibold tracking-tight">Your email app should open now.</h2>
        <p className="max-w-md leading-7 text-zinc-600 dark:text-zinc-400">
          Just press send there. If nothing opened, email me directly at{" "}
          <a href={`mailto:${recipient}`} className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50">
            {recipient}
          </a>
          .
        </p>
        <button type="button" onClick={() => setSubmitted(false)} className="text-sm font-semibold underline underline-offset-4">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 rounded-[2rem] border border-zinc-200 p-6 sm:grid-cols-2 sm:p-8 dark:border-zinc-800">
      <div>
        <label htmlFor="name" className={labelClass}>Name *</label>
        <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="email" className={labelClass}>Email *</label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={fieldClass} />
      </div>

      <div>
        <label htmlFor="projectType" className={labelClass}>Project type *</label>
        <select id="projectType" name="projectType" required defaultValue="" className={fieldClass}>
          <option value="" disabled>Choose one</option>
          {projectTypes.map((type) => <option key={type}>{type}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="budget" className={labelClass}>Budget</label>
        <select id="budget" name="budget" defaultValue="" className={fieldClass}>
          <option value="" disabled>Choose a range</option>
          {budgets.map((budget) => <option key={budget}>{budget}</option>)}
        </select>
      </div>

      <fieldset className="sm:col-span-2">
        <legend className={labelClass}>Timeline</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {timelines.map((timeline) => (
            <label key={timeline} className="cursor-pointer">
              <input type="radio" name="timeline" value={timeline} className="peer sr-only" />
              <span className="inline-flex rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium transition-colors peer-checked:border-zinc-950 peer-checked:bg-zinc-950 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-zinc-950/30 dark:border-zinc-700 dark:peer-checked:border-zinc-50 dark:peer-checked:bg-zinc-50 dark:peer-checked:text-zinc-950">
                {timeline}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="references" className={labelClass}>Reference websites</label>
        <input id="references" name="references" placeholder="Links to sites you like (optional)" className={fieldClass} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="details" className={labelClass}>Project details *</label>
        <textarea id="details" name="details" required minLength={20} rows={6} placeholder="What do you need, who is it for, and which pages or features should it have?" className={fieldClass} />
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">* Required. Submitting opens your email app with this brief filled in.</p>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 motion-reduce:transition-none dark:bg-zinc-50 dark:text-zinc-950">
          Send request
          <Send className="size-4" aria-hidden />
        </button>
      </div>
    </form>
  );
}
