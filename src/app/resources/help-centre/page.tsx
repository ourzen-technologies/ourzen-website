import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, LifeBuoy, Mail, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Help Centre — Onboarding & Support",
  description:
    "Find onboarding resources, support contact channels, and FAQs for OURZEN POS, OURZEN Payroll, and custom software projects.",
  path: "/resources/help-centre",
});

export default function HelpCentrePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Help Centre"
          title="Support & Onboarding"
          highlight="When You Need It."
          description="Our Help Centre grows alongside customer onboarding for OURZEN POS and OURZEN Payroll. Reach our team directly for setup, billing, or technical questions."
          primaryCta={{ label: "Contact Support", href: "/contact" }}
          secondaryCta={{ label: "Product Documentation", href: "/resources/docs" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="p-7">
                <Mail className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                  Direct Email Support
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Send questions to <strong className="text-[#082653]">ourzentechnologies@gmail.com</strong>. We typically respond within 1 business day.
                </p>
              </Card>

              <Card className="p-7">
                <LifeBuoy className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                  FAQs &amp; Quick Answers
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Browse common questions covering timelines, IP ownership, OURZEN POS, and OURZEN Payroll.
                </p>
                <Link
                  href="/resources/faqs"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline"
                >
                  Open FAQs <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>

              <Card className="p-7">
                <MessageSquare className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                  Guided Onboarding
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Rolling out OURZEN POS or Payroll for your team? Request a dedicated onboarding session.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline"
                >
                  Schedule Onboarding <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
