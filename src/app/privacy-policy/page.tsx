import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How OURZEN Technologies collects, uses, and protects your information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Legal & Trust"
          title="Privacy Policy"
          description="Last updated: December 2026. This policy explains how OURZEN Technologies handles information submitted through our website."
        />
        <section className="py-16">
          <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-[#64748B] sm:px-6 lg:px-8">
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit an enquiry or demo request, we collect the details you provide such as your name, business email, company name, selected service or product, and project description.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                2. How We Use Information
              </h2>
              <p className="mt-2">
                We use submitted information solely to respond to your enquiry, prepare proposals or demos, provide requested services, and improve our website and products. We do not sell your personal information.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                3. Data Protection &amp; Retention
              </h2>
              <p className="mt-2">
                We apply reasonable technical and organizational safeguards to protect enquiry records and retain them only as long as necessary to fulfill your request or meet legal obligations.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                4. Contact
              </h2>
              <p className="mt-2">
                For privacy questions or requests to update or remove your information, email <strong className="text-[#082653]">ourzentechnologies@gmail.com</strong>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
