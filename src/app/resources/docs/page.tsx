import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCode2, Layers, Wallet } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Product Documentation",
  description:
    "Documentation hub for OURZEN POS, OURZEN Payroll, and API integration references.",
  path: "/resources/docs",
});

export default function DocsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Product Documentation"
          title="Guides & Technical"
          highlight="Reference Docs."
          description="Structured documentation index for OURZEN SaaS products. Full interactive onboarding guides will be published as customer cohorts roll out."
          primaryCta={{ label: "Request Early Docs Access", href: "/contact" }}
          secondaryCta={{ label: "Help Centre", href: "/resources/help-centre" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="p-7">
                <Layers className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                  OURZEN POS Docs
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#64748B]">
                  <li>• Store &amp; branch setup</li>
                  <li>• Product catalog &amp; barcodes</li>
                  <li>• Billing, orders &amp; invoices</li>
                  <li>• End-of-day reconciliation</li>
                </ul>
                <Link
                  href="/products/pos"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline"
                >
                  Product overview <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>

              <Card className="p-7">
                <Wallet className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                  OURZEN Payroll Docs
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#64748B]">
                  <li>• Employee directory setup</li>
                  <li>• Attendance &amp; leave rules</li>
                  <li>• Salary structures &amp; deductions</li>
                  <li>• Monthly runs &amp; PDF payslips</li>
                </ul>
                <Link
                  href="/products/payroll"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline"
                >
                  Product overview <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>

              <Card className="p-7">
                <FileCode2 className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                  API &amp; Integrations
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#64748B]">
                  <li>• REST API conventions</li>
                  <li>• Authentication &amp; roles</li>
                  <li>• Webhooks &amp; sync flows</li>
                  <li>• Accounting &amp; ERP exports</li>
                </ul>
                <Link
                  href="/services/api-system-integration"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline"
                >
                  Integration services <ArrowRight className="h-4 w-4" />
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
