import type { Metadata } from "next";

import { CommissionForm } from "@/components/commission/CommissionForm";

export const metadata: Metadata = { title: "Commission Form" };

const steps = [
  { title: "Share your brief", text: "Tell me what you need through this form." },
  { title: "Discuss & quote", text: "I get back to you with questions and an estimate." },
  { title: "Build & review", text: "You get progress previews and revision rounds before launch." },
];

export default function CommissionFormPage() {
  return (
    <div className="grid w-full gap-12 py-8 sm:py-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <section className="space-y-8">
        <div className="space-y-5">
          <p className="text-sm font-medium tracking-wide text-zinc-600 dark:text-zinc-400">Commission</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s build your website.</h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Personal portfolios, landing pages, and company profiles — responsive, fast, and tested before launch.
          </p>
        </div>
        <ol className="space-y-5">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold dark:bg-zinc-900">{index + 1}</span>
              <div>
                <p className="font-semibold">{step.title}</p>
                <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <CommissionForm />
    </div>
  );
}
