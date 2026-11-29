import type { Metadata } from "next";

export const metadata: Metadata = { title: "Commission Form" };

export default function CommissionFormPage() {
  return (
    <section className="flex min-h-[40vh] w-full items-center justify-center">
      <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">On Project</h1>
    </section>
  );
}
