import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Product Updates — OURZEN POS & OURZEN Payroll",
  description:
    "Latest product announcements, improvements, and roadmap milestones for OURZEN software products.",
  path: "/products/updates",
});

const updates = [
  {
    date: "December 2026",
    product: "OURZEN POS",
    badge: "Release",
    title: "Improved Multi-Branch Sales Summaries",
    summary:
      "Streamlined end-of-day branch reconciliation views so store owners can compare revenue and order counts across locations in one screen.",
  },
  {
    date: "December 2026",
    product: "OURZEN Payroll",
    badge: "Enhancement",
    title: "Cleaner PDF Payslip Layouts",
    summary:
      "Updated itemized earnings and deductions formatting for improved readability across desktop and mobile downloads.",
  },
  {
    date: "November 2026",
    product: "OURZEN Platform",
    badge: "Roadmap",
    title: "Unified Documentation & Onboarding Track",
    summary:
      "Preparing structured Help Centre guides and product documentation for upcoming customer onboarding cohorts.",
  },
];

export default function ProductUpdatesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="OURZEN Products • Changelog"
          title="Product Updates &"
          highlight="Release Notes."
          description="Track improvements, refinements, and upcoming milestones across OURZEN POS, OURZEN Payroll, and future SaaS products."
          primaryCta={{ label: "Request a Demo", href: "/contact" }}
          secondaryCta={{ label: "All Products", href: "/products" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
            {updates.map((u) => (
              <Card key={u.title} className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                  <span className="rounded-full bg-[#FF6B00]/10 px-3 py-1 text-[#FF6B00]">
                    {u.product}
                  </span>
                  <span className="rounded-full bg-[#F3F6FA] px-3 py-1 text-[#082653]">
                    {u.badge}
                  </span>
                  <span className="text-[#64748B]">{u.date}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#082653]">
                  {u.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {u.summary}
                </p>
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
