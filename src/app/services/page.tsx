import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";
import { services } from "@/lib/site-data";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Technology Services — Custom Software, Web, App & SaaS",
  description:
    "Explore OURZEN Technologies engineering services: custom software, websites, web apps, mobile apps, SaaS development, UI/UX design, APIs, and support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Technology Services Division"
          title="Custom Engineering Built"
          highlight="Around Your Business."
          description="Dedicated software development services for organizations that need tailored websites, web applications, mobile apps, SaaS platforms, integrations, and ongoing support."
          primaryCta={{ label: "Request a Quote", href: "/request-quote" }}
          secondaryCta={{ label: "View Our Products", href: "/products" }}
          breadcrumbs={[{ label: "Services" }]}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <Card
                  key={service.slug}
                  className="flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                      0{i + 1}
                    </span>
                    <h2 className="mt-2 font-display text-xl font-bold text-[#082653]">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold text-[#082653]">
                      {service.benefit}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#FF6B00] hover:underline"
                    >
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          title="Not sure which service fits your project?"
          description="Share your goals and constraints—we'll recommend whether custom development or a ready SaaS product is the better fit."
          primaryLabel="Request a Quote"
          primaryHref="/request-quote"
          secondaryLabel="Explore Solutions"
          secondaryHref="/solutions"
        />
      </main>
      <Footer />
    </div>
  );
}
