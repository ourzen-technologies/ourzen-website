import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";
import { guides } from "@/lib/site-data";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Guides & Insights",
  description:
    "Checklists and implementation guides covering custom software scoping, website SEO launches, and OURZEN POS onboarding.",
  path: "/resources/guides",
});

export default function GuidesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Guides & Insights"
          title="Blueprints for Smarter"
          highlight="Technology Decisions."
          description="Structured guides to help business owners and technical leads plan, launch, and adopt reliable software."
          primaryCta={{ label: "Talk to Our Team", href: "/contact" }}
          secondaryCta={{ label: "Browse Blog", href: "/resources/blog" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {guides.map((guide) => (
                <Card key={guide.title} className="flex flex-col justify-between p-7">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                      <Compass className="h-4 w-4" />
                      {guide.type}
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-bold text-[#082653]">
                      {guide.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {guide.summary}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#082653] hover:text-[#FF6B00]"
                  >
                    Request this guide <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
