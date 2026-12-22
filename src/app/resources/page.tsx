import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Compass,
  FileCode2,
  HelpCircle,
  LifeBuoy,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Resources — Blog, Case Studies, Guides & Docs",
  description:
    "Explore OURZEN Technologies articles, case studies, practical guides, FAQs, Help Centre, and product documentation.",
  path: "/resources",
});

const resourceCards = [
  {
    icon: Briefcase,
    title: "Case Studies",
    desc: "Real-world engineering outcomes showing client problems, our solutions, and measurable impact.",
    href: "/resources/case-studies",
  },
  {
    icon: BookOpen,
    title: "Blog",
    desc: "Insights on custom software development, SaaS architecture, retail technology, and payroll automation.",
    href: "/resources/blog",
  },
  {
    icon: Compass,
    title: "Guides & Insights",
    desc: "Practical checklists and blueprints for scoping software projects and rolling out business tools.",
    href: "/resources/guides",
  },
  {
    icon: HelpCircle,
    title: "FAQs",
    desc: "Clear answers on timelines, IP ownership, pricing, support SLAs, OURZEN POS, and OURZEN Payroll.",
    href: "/resources/faqs",
  },
  {
    icon: LifeBuoy,
    title: "Help Centre",
    desc: "Customer onboarding, account setup, and support channels for OURZEN products and services.",
    href: "/resources/help-centre",
  },
  {
    icon: FileCode2,
    title: "Product Documentation",
    desc: "Structured technical and usage documentation for OURZEN POS and OURZEN Payroll.",
    href: "/resources/docs",
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Shared Resources Hub"
          title="Knowledge, Evidence &"
          highlight="Product Support."
          description="Shared resources supporting both our custom engineering clients and our SaaS product customers—built for clarity, expertise, and transparency."
          primaryCta={{ label: "Read Case Studies", href: "/resources/case-studies" }}
          secondaryCta={{ label: "Contact Support", href: "/contact" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {resourceCards.map((item) => {
                const Icon = item.icon;
                return (
                  <Card
                    key={item.title}
                    className="flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F6FA]">
                        <Icon className="h-5 w-5 text-[#FF6B00]" />
                      </div>
                      <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {item.desc}
                      </p>
                    </div>
                    <Link
                      href={item.href}
                      className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline"
                    >
                      Open {item.title} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
