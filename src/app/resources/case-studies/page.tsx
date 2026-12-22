import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";
import { caseStudies } from "@/lib/site-data";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies — Proven Outcomes",
  description:
    "Demonstrated engineering and product outcomes across retail POS, automated payroll, and custom B2B software.",
  path: "/resources/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="E-E-A-T Evidence • Case Studies"
          title="Real Problems. Practical Software."
          highlight="Measured Outcomes."
          description="See how OURZEN Products and Technology Services help businesses eliminate manual work, speed up operations, and gain real-time visibility."
          primaryCta={{ label: "Start Your Project", href: "/contact" }}
          secondaryCta={{ label: "Explore Products", href: "/products" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
            {caseStudies.map((cs) => (
              <Card key={cs.title} className="grid gap-8 p-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-md bg-[#F3F6FA] px-3 py-1 text-xs font-bold text-[#082653]">
                      {cs.tag}
                    </span>
                    <span className="rounded-md bg-[#FF6B00]/10 px-3 py-1 text-xs font-bold text-[#FF6B00]">
                      {cs.division} Division
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-[#082653] sm:text-3xl">
                    {cs.title}
                  </h2>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        The Challenge
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#082653]">
                        {cs.problem}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Our Solution
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#082653]">
                        {cs.solution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl bg-[#F3F6FA] p-6 lg:col-span-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                      Measured Outcome
                    </p>
                    <p className="mt-2 font-display text-lg font-bold text-[#082653]">
                      {cs.outcome}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {cs.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-white px-2.5 py-1 text-xs font-semibold text-[#082653]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
