import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Products — OURZEN POS & OURZEN Payroll",
  description:
    "Explore SaaS software products built and owned by OURZEN Technologies, including OURZEN POS and OURZEN Payroll.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="OURZEN Products Division"
          title="Software Products Built to"
          highlight="Run Daily Operations."
          description="Purpose-built SaaS platforms owned, maintained, and continuously improved by OURZEN Technologies—separate from our custom client development services."
          primaryCta={{ label: "Request a Product Demo", href: "/request-demo" }}
          secondaryCta={{ label: "View Product Updates", href: "/products/updates" }}
          breadcrumbs={[{ label: "Products" }]}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <Card className="flex flex-col justify-between p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FF6B00]/10 px-3.5 py-1 text-xs font-bold text-[#FF6B00]">
                      Point of Sale
                    </span>
                    <span className="text-xs font-semibold text-[#64748B]">
                      Retail &amp; Hospitality
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-bold text-[#082653]">
                    OURZEN POS
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    A fast, reliable Point of Sale platform designed for smooth
                    checkout, order and invoice management, and real-time
                    multi-branch visibility.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-[#082653]">
                    {[
                      "High-speed billing & barcode checkout",
                      "Order, table, and invoice management",
                      "Real-time branch sales & stock tracking",
                      "Automated daily reconciliation reports",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/products/pos">
                    <Button variant="primary" size="md">
                      Explore OURZEN POS
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/request-demo">
                    <Button variant="secondary" size="md">
                      Book Demo
                    </Button>
                  </Link>
                </div>
              </Card>

              <Card className="flex flex-col justify-between p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#082653]/10 px-3.5 py-1 text-xs font-bold text-[#082653]">
                      HR &amp; Payroll
                    </span>
                    <span className="text-xs font-semibold text-[#64748B]">
                      Workforce Management
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-bold text-[#082653]">
                    OURZEN Payroll
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    Centralize employee records, attendance, leave tracking, and
                    automated monthly salary runs with clean PDF payslip
                    generation.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-[#082653]">
                    {[
                      "Centralized employee directory & records",
                      "Attendance, shifts & leave tracking",
                      "Flexible salary structures & deductions",
                      "One-click payroll runs & PDF payslips",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/products/payroll">
                    <Button variant="primary" size="md">
                      Explore OURZEN Payroll
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/request-demo">
                    <Button variant="secondary" size="md">
                      Book Demo
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Future Products */}
        <section className="bg-[#F3F6FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                  Multi-Product Roadmap
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                  Built to Grow With{" "}
                  <span className="text-[#FF6B00]">Future SaaS Products.</span>
                </h2>
                <p className="mt-3 text-base text-[#64748B]">
                  Our product division is designed to house new focused business
                  tools as we expand—without mixing them into our custom client
                  development services.
                </p>
              </div>
              <Link href="/products/updates">
                <Button variant="secondary" size="md">
                  See Release Notes
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  <Clock className="h-4 w-4 text-[#FF6B00]" />
                  Expanding Suite
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#082653]">
                  Future SaaS Products
                </h3>
                <p className="mt-2 text-sm text-[#64748B]">
                  New OURZEN-owned software products will be announced here once
                  ready for public release. Follow Product Updates for the latest
                  verified milestones.
                </p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  <Sparkles className="h-4 w-4 text-[#FF6B00]" />
                  Need Something Specific?
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#082653]">
                  Custom Software Services
                </h3>
                <p className="mt-2 text-sm text-[#64748B]">
                  If your business needs a bespoke platform built around your
                  unique workflows, explore our Technology Services division.
                </p>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline"
                >
                  Explore Technology Services <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            </div>
          </div>
        </section>

        <CtaBanner
          title="Want to see our products in action?"
          description="Schedule a walkthrough of OURZEN POS or OURZEN Payroll with our team."
          primaryLabel="Request a Demo"
          primaryHref="/request-demo"
          secondaryLabel="View Case Studies"
          secondaryHref="/resources/case-studies"
        />
      </main>
      <Footer />
    </div>
  );
}
