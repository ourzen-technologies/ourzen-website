import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description:
    "Explore career opportunities with OURZEN Technologies across software engineering, product, design, and customer success.",
  path: "/careers",
});

const roles = [
  {
    title: "Full-Stack Engineer (Next.js & TypeScript)",
    type: "Engineering • Full-time",
    summary:
      "Build client web applications and contribute to core features across OURZEN POS and OURZEN Payroll.",
  },
  {
    title: "UI/UX Designer",
    type: "Product & Design • Full-time / Contract",
    summary:
      "Design clear, accessible interfaces and reusable component systems for SaaS products and business portals.",
  },
  {
    title: "Product Onboarding & Support Specialist",
    type: "Customer Success • Full-time",
    summary:
      "Help retail and services teams onboard smoothly onto OURZEN POS and OURZEN Payroll.",
  },
];

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Careers"
          title="Build Practical Software That"
          highlight="Businesses Rely On."
          description="We value clear thinking, clean code, ownership, and direct communication. Reach out if you enjoy shipping software that solves real operational problems."
          primaryCta={{ label: "Send Your Profile", href: "/contact" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
            {roles.map((role) => (
              <Card key={role.title} className="flex flex-col justify-between gap-4 p-7 sm:flex-row sm:items-center">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                    <Rocket className="h-3.5 w-3.5" />
                    {role.type}
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#082653]">
                    {role.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#64748B]">{role.summary}</p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#082653] px-4 py-2 text-sm font-semibold text-[#082653] transition-colors hover:bg-[#082653] hover:text-white"
                >
                  Apply <ArrowRight className="h-4 w-4" />
                </Link>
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
