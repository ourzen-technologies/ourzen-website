import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Refund & Cancellation Policy",
  description: "Refund and cancellation terms for OURZEN Technologies services and SaaS subscriptions.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Legal & Trust"
          title="Refund & Cancellation Policy"
          description="Last updated: December 2026. Transparent cancellation and refund terms for custom projects and SaaS subscriptions."
        />
        <section className="py-16">
          <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-[#64748B] sm:px-6 lg:px-8">
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                1. SaaS Subscriptions
              </h2>
              <p className="mt-2">
                For subscription products such as OURZEN POS and OURZEN Payroll, cancellations take effect at the end of the current billing period unless otherwise stated in your subscription agreement.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                2. Custom Development Services
              </h2>
              <p className="mt-2">
                Milestone payments for completed and approved development phases are non-refundable. If a project is cancelled mid-phase, billing is settled based on documented work completed under the signed statement of work.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                3. Requesting Assistance
              </h2>
              <p className="mt-2">
                For billing, cancellation, or refund questions, please contact <strong className="text-[#082653]">ourzentechnologies@gmail.com</strong>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
