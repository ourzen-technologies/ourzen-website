import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ShoppingBag,
  Truck,
  Users,
  Utensils,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Solutions — Industry & Business Solutions",
  description:
    "Discover how OURZEN combines SaaS products and custom software engineering to solve real retail, hospitality, workforce, and operational challenges.",
  path: "/solutions",
});

const industries = [
  {
    icon: ShoppingBag,
    title: "Retail & Multi-Branch Stores",
    desc: "Fast checkout, barcode billing, branch-level sales visibility, and real-time stock tracking powered by OURZEN POS and custom integrations.",
    link: { label: "Explore OURZEN POS", href: "/products/pos" },
  },
  {
    icon: Utensils,
    title: "Restaurants & Hospitality",
    desc: "Order and invoice workflows designed for quick counter service, daily sales summaries, and staff coordination.",
    link: { label: "Explore OURZEN POS", href: "/products/pos" },
  },
  {
    icon: Users,
    title: "Services & Growing Teams",
    desc: "Centralized employee records, attendance tracking, automated payroll runs, and itemized payslips with OURZEN Payroll.",
    link: { label: "Explore OURZEN Payroll", href: "/products/payroll" },
  },
  {
    icon: Truck,
    title: "Distribution & Wholesale",
    desc: "Custom B2B ordering portals replacing manual phone/WhatsApp orders with live pricing, tracking, and automated invoicing.",
    link: { label: "Explore Custom Software", href: "/services/custom-software-development" },
  },
];

const businessNeeds = [
  {
    title: "Replacing Spreadsheets & Manual Data Entry",
    desc: "Move billing, attendance, and reporting into structured cloud tools that cut errors and save hours every week.",
  },
  {
    title: "Unifying Disconnected Systems",
    desc: "Connect POS, accounting, CRM, and payment gateways with dependable API and webhook integrations.",
  },
  {
    title: "Modernizing Your Customer-Facing Presence",
    desc: "Launch fast, SEO-ready corporate websites and mobile apps that build credibility and capture leads.",
  },
  {
    title: "Launching a New SaaS Product",
    desc: "Partner with a team that actively builds and runs its own SaaS platforms to go from idea to scalable product.",
  },
];

export default function SolutionsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Business Solutions"
          title="Practical Solutions for"
          highlight="Real Business Problems."
          description="Solutions show how we combine our software products (OURZEN POS & OURZEN Payroll) with our engineering services to solve operational bottlenecks."
          primaryCta={{ label: "Discuss Your Challenge", href: "/contact" }}
          secondaryCta={{ label: "View Products", href: "/products" }}
        />

        {/* Clear comparison: Products vs Services vs Solutions */}
        <section className="border-b border-slate-100 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  label: "Products",
                  purpose: "Software we own and sell",
                  example: "OURZEN POS & OURZEN Payroll",
                  href: "/products",
                },
                {
                  label: "Services",
                  purpose: "Development work we provide",
                  example: "Custom software, websites & apps",
                  href: "/services",
                },
                {
                  label: "Solutions",
                  purpose: "Business problems we solve",
                  example: "Retail ops, payroll automation & B2B portals",
                  href: "#industry",
                },
              ].map((item) => (
                <Card key={item.label} className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-[#082653]">
                    {item.purpose}
                  </p>
                  <p className="mt-1 text-sm text-[#64748B]">{item.example}</p>
                  <Link
                    href={item.href}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#082653] hover:text-[#FF6B00]"
                  >
                    Go to {item.label} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* By Industry */}
        <section id="industry" className="bg-[#F3F6FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Solutions by Industry
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                Built for How Your{" "}
                <span className="text-[#FF6B00]">Industry Works.</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {industries.map((ind) => {
                const Icon = ind.icon;
                return (
                  <Card key={ind.title} className="flex flex-col justify-between p-7">
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F6FA]">
                        <Icon className="h-5 w-5 text-[#FF6B00]" />
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-bold text-[#082653]">
                        {ind.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {ind.desc}
                      </p>
                    </div>
                    <Link
                      href={ind.link.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B00] hover:underline"
                    >
                      {ind.link.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* By Business Needs */}
        <section id="business-needs" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Solutions by Business Needs
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                Solve Bottlenecks That{" "}
                <span className="text-[#FF6B00]">Slow Growth.</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {businessNeeds.map((need) => (
                <Card key={need.title} className="p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#082653]">
                        {need.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                        {need.desc}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Business Solutions */}
        <section id="custom" className="bg-[#F3F6FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Card className="grid gap-8 p-8 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                  <Wrench className="h-4 w-4" />
                  Custom Business Solutions
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold text-[#082653]">
                  Have a workflow that doesn&apos;t fit a standard template?
                </h2>
                <p className="mt-3 text-base text-[#64748B]">
                  We audit your current process and design a focused mix of
                  OURZEN software, third-party integrations, and custom-built
                  modules—so you only build what adds real value.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#FF6B00] px-7 text-base font-semibold text-white shadow-sm hover:bg-[#e56000]"
                >
                  <Building2 className="h-4 w-4" />
                  Plan Your Solution
                </Link>
              </div>
            </Card>
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
