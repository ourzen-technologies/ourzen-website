import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqAccordion } from "@/components/FaqAccordion";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "FAQs — Frequently Asked Questions",
  description:
    "Answers to common questions about OURZEN Technologies custom development, IP ownership, pricing, support, OURZEN POS, and OURZEN Payroll.",
  path: "/resources/faqs",
});

export default function FaqsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Frequently Asked Questions"
          title="Clear Answers"
          highlight="Before You Start."
          description="Straightforward information on timelines, source code ownership, pricing models, SLA support, and our SaaS products."
          primaryCta={{ label: "Ask a Question", href: "/contact" }}
        />

        <section className="bg-[#F3F6FA] py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <FaqAccordion />
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
