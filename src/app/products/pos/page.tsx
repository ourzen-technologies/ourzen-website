import type { Metadata } from "next";
import Link from "next/link";
import {
  BarChart3,
  CheckCircle2,
  CreditCard,
  Layers,
  Receipt,
  ShieldCheck,
  Store,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "OURZEN POS — Billing, Orders & Multi-Branch Point of Sale",
  description:
    "OURZEN POS helps retail stores and restaurants manage fast billing, orders, invoices, and real-time operational visibility.",
  path: "/products/pos",
});

const features = [
  {
    icon: CreditCard,
    title: "Fast Checkout & Billing",
    desc: "Streamlined billing screen with barcode support, discounts, split payments, and instant receipts to keep queues moving.",
  },
  {
    icon: Receipt,
    title: "Order & Invoice Management",
    desc: "Manage walk-in orders, takeout, invoices, returns, and tax breakdowns from a single clean workspace.",
  },
  {
    icon: Store,
    title: "Multi-Branch Visibility",
    desc: "Monitor daily sales, cashier shifts, and branch-level performance without waiting for manual spreadsheets.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Reporting",
    desc: "Automated end-of-day summaries, top-selling items, and revenue trends ready for business owners at a glance.",
  },
  {
    icon: Layers,
    title: "Integration Ready",
    desc: "Connect sales data with accounting, ERP, or inventory workflows via clean API integration options.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    desc: "Assign clear permissions for owners, store managers, and cashiers with complete transaction tracking.",
  },
];

export default function PosProductPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="OURZEN Products • Point of Sale"
          title="OURZEN POS for Fast Billing &"
          highlight="Smarter Store Ops."
          description="Built for retail shops, supermarkets, and restaurants that need reliable checkout speed, clear order tracking, and real-time sales visibility across every counter."
          primaryCta={{ label: "Request OURZEN POS Demo", href: "/request-demo" }}
          secondaryCta={{ label: "View Documentation", href: "/resources/docs" }}
          breadcrumbs={[
            { label: "Products", href: "/products" },
            { label: "OURZEN POS" },
          ]}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Core Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                Everything You Need at the{" "}
                <span className="text-[#FF6B00]">Point of Sale.</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <Card key={f.title} className="p-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F6FA]">
                      <Icon className="h-5 w-5 text-[#FF6B00]" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#082653]">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {f.desc}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#F3F6FA] py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Who It&apos;s For
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653]">
                Designed for Growing Retail &amp; Hospitality Teams
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-[#082653]">
                {[
                  "Retail stores managing fast-moving SKUs and barcode checkout",
                  "Restaurants and cafés handling orders, bills, and daily summaries",
                  "Multi-branch businesses replacing manual end-of-day reconciliation",
                  "Owners wanting clear sales insights without complex ERP bloat",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                Representative Workflow
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#082653]">
                Multi-Branch Retail Billing &amp; Stock Visibility
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Replace disconnected spreadsheets with a unified checkout,
                order, and branch reporting workflow tailored for growing retail
                and hospitality operations.
              </p>
              <Link
                href="/resources/case-studies"
                className="mt-5 inline-block text-sm font-bold text-[#FF6B00] hover:underline"
              >
                Explore solution workflows →
              </Link>
            </Card>
          </div>
        </section>

        <CtaBanner
          title="See OURZEN POS running with your catalog"
          description="Book a focused demo and learn how OURZEN POS streamlines billing, orders, and branch reporting."
          primaryLabel="Book POS Demo"
          primaryHref="/request-demo"
          secondaryLabel="Explore All Products"
          secondaryHref="/products"
        />
      </main>
      <Footer />
    </div>
  );
}
