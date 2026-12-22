import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "Terms governing use of the OURZEN Technologies website, services, and SaaS products.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Legal & Trust"
          title="Terms & Conditions"
          description="Last updated: December 2026. These terms apply to visitors and customers using OURZEN Technologies websites and services."
        />
        <section className="py-16">
          <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-[#64748B] sm:px-6 lg:px-8">
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                1. Use of Website
              </h2>
              <p className="mt-2">
                Content on this website is provided for general information about OURZEN Technologies, our software products, and our development services. You agree not to misuse the site or its enquiry forms.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                2. Services &amp; Product Agreements
              </h2>
              <p className="mt-2">
                Custom software development engagements and SaaS subscriptions (including OURZEN POS and OURZEN Payroll) are governed by separate written proposals, statements of work, or subscription agreements.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                3. Intellectual Property
              </h2>
              <p className="mt-2">
                Website branding, copy, and OURZEN SaaS products remain the intellectual property of OURZEN Technologies. For custom client builds, source code and IP transfer according to the signed project agreement.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                4. Contact
              </h2>
              <p className="mt-2">
                Questions about these terms may be sent to <strong className="text-[#082653]">ourzentechnologies@gmail.com</strong>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
