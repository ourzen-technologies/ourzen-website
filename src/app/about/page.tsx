import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Code2, Sparkles, Target, Eye } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Mission, Vision & Divisions",
  description:
    "OURZEN Technologies combines custom software engineering services with our own SaaS products—OURZEN POS and OURZEN Payroll.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="About OURZEN Technologies"
          title="Engineering Practical Technology"
          highlight="You Can Verify."
          description="OURZEN Technologies is a parent technology company operating two distinct divisions: custom software engineering services for clients, and our own business SaaS products."
          primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
          secondaryCta={{ label: "Meet Our Team", href: "/team" }}
        />

        {/* Two Divisions */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="p-8">
                <Code2 className="h-7 w-7 text-[#FF6B00]" />
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                  Division 01
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#082653]">
                  Technology Services
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  Custom software, corporate websites, web applications, mobile
                  apps, SaaS engineering, UI/UX design, API integrations, and
                  ongoing SLA maintenance tailored to client requirements.
                </p>
                <Link
                  href="/services"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline"
                >
                  Explore Services <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>

              <Card className="bg-[#082653] p-8 text-white">
                <Sparkles className="h-7 w-7 text-[#FF6B00]" />
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                  Division 02
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  Our Software Products
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Focused, production-ready SaaS products built and owned by
                  OURZEN—led by <strong className="text-white">OURZEN POS</strong>{" "}
                  and <strong className="text-white">OURZEN Payroll</strong>,
                  designed to simplify daily business operations.
                </p>
                <Link
                  href="/products"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline"
                >
                  Explore Products <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section id="mission-vision" className="bg-[#F3F6FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="p-8">
                <Target className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-2xl font-bold text-[#082653]">
                  Our Mission
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  To make enterprise-grade software accessible, maintainable,
                  and genuinely useful for growing businesses—without unnecessary
                  complexity or lock-in.
                </p>
              </Card>

              <Card className="p-8">
                <Eye className="h-6 w-6 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-2xl font-bold text-[#082653]">
                  Our Vision
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  To grow into a trusted multi-product technology company where
                  businesses rely on both our SaaS platforms and our engineering
                  team to modernize operations.
                </p>
              </Card>
            </div>

            <Card className="mt-8 p-8">
              <div className="flex items-start gap-4">
                <Award className="mt-1 h-6 w-6 shrink-0 text-[#FF6B00]" />
                <div>
                  <h3 className="font-display text-xl font-bold text-[#082653]">
                    Why Dual Focus Benefits Our Clients
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    Operating our own SaaS products sharpens our engineering
                    discipline—we experience uptime, onboarding, data integrity,
                    and real customer feedback firsthand. Every client project
                    benefits from that product-owner mindset.
                  </p>
                </div>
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
