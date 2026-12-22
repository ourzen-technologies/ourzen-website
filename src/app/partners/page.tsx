import type { Metadata } from "next";
import { Building2, Handshake, Wrench } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Partners",
  description:
    "Partner with OURZEN Technologies for SaaS reselling, hardware/POS integration, or technical delivery collaboration.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Partnerships"
          title="Grow Together With"
          highlight="OURZEN Technologies."
          description="We collaborate with agencies, hardware providers, consultants, and technology vendors to deliver complete solutions for growing businesses."
          primaryCta={{ label: "Become a Partner", href: "/contact" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="p-7">
                <Handshake className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                  Reseller &amp; Referral Partners
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  Bring OURZEN POS and OURZEN Payroll to your retail, restaurant, and SMB client networks.
                </p>
              </Card>
              <Card className="p-7">
                <Wrench className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                  Hardware &amp; Integration Partners
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  Pair barcode scanners, receipt printers, payment terminals, and accounting platforms with OURZEN software.
                </p>
              </Card>
              <Card className="p-7">
                <Building2 className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                  Agency Delivery Partners
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  Extend your team with dependable engineering capacity for custom web, mobile, and SaaS builds.
                </p>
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
