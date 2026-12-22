import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";
import { services } from "@/lib/site-data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedServices = services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Technology Services"
          title={service.title}
          description={service.summary}
          primaryCta={{ label: `Request Quote: ${service.shortTitle}`, href: "/request-quote" }}
          secondaryCta={{ label: "View All Services", href: "/services" }}
          breadcrumbs={[
            { label: "Services", href: "/services" },
            { label: service.shortTitle },
          ]}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#FF6B00]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all services
            </Link>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-7">
                <Card className="p-7">
                  <h2 className="font-display text-2xl font-bold text-[#082653]">
                    What You Get
                  </h2>
                  <ul className="mt-5 space-y-3 text-sm text-[#082653]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-7">
                  <h2 className="font-display text-2xl font-bold text-[#082653]">
                    How We Deliver It
                  </h2>
                  <ol className="mt-5 space-y-4">
                    {service.process.map((step, i) => (
                      <li key={step} className="flex items-start gap-4">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF6B00]/10 font-display text-xs font-bold text-[#FF6B00]">
                          {i + 1}
                        </span>
                        <span className="pt-0.5 text-sm text-[#64748B]">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </Card>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <Card className="p-7">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                    Key Advantage
                  </p>
                  <p className="mt-2 font-display text-xl font-bold text-[#082653]">
                    {service.benefit}
                  </p>
                  <hr className="my-5 border-slate-100" />
                  <h3 className="font-display text-base font-bold text-[#082653]">
                    Ideal For
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
                    {service.idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-7">
                  <h3 className="font-display text-base font-bold text-[#082653]">
                    Typical Tech Stack
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-[#F3F6FA] px-3 py-1.5 text-xs font-semibold text-[#082653]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F3F6FA] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#082653]">
              Related Services
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedServices.map((item) => (
                <Card key={item.slug} className="p-6">
                  <h3 className="font-display text-lg font-bold text-[#082653]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">{item.tagline}</p>
                  <Link
                    href={`/services/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#FF6B00] hover:underline"
                  >
                    Explore service <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          title={`Start your ${service.shortTitle} project`}
          description="Send us a brief overview of your goals and timeline—we respond within 1 business day."
          primaryLabel="Request a Quote"
          primaryHref="/request-quote"
          secondaryLabel="See Case Studies"
          secondaryHref="/resources/case-studies"
        />
      </main>
      <Footer />
    </div>
  );
}
