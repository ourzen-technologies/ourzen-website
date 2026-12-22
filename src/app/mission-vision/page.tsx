import type { Metadata } from "next";
import { Eye, ShieldCheck, Target } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mission & Vision",
  description:
    "Explore the mission, vision, and core principles guiding OURZEN Technologies across software products and client engineering services.",
  path: "/mission-vision",
});

const values = [
  {
    title: "Practical Engineering",
    desc: "We prioritize reliable, maintainable software that solves real operational problems over unnecessary complexity.",
  },
  {
    title: "Clear Communication",
    desc: "Honest scopes, realistic timelines, and straightforward updates throughout every engagement.",
  },
  {
    title: "Product Ownership Mindset",
    desc: "Building our own SaaS products sharpens how we design, test, secure, and support every client system.",
  },
];

export default function MissionVisionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Company • Mission & Vision"
          title="One Platform."
          highlight="Endless Possibilities."
          description="The principles guiding how OURZEN Technologies builds its own SaaS products and delivers custom technology services."
          breadcrumbs={[
            { label: "Company", href: "/company" },
            { label: "Mission & Vision" },
          ]}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="p-8">
                <Target className="h-7 w-7 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-2xl font-bold text-[#082653]">
                  Our Mission
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  To make reliable, maintainable business software accessible
                  for growing companies—whether through ready-to-use OURZEN SaaS
                  products or tailored custom engineering.
                </p>
              </Card>

              <Card className="bg-[#082653] p-8 text-white">
                <Eye className="h-7 w-7 text-[#FF6B00]" />
                <h2 className="mt-4 font-display text-2xl font-bold text-white">
                  Our Vision
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  To become a trusted multi-product technology company helping
                  businesses modernize operations with clarity, security, and
                  long-term confidence.
                </p>
              </Card>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {values.map((v) => (
                <Card key={v.title} className="p-6">
                  <ShieldCheck className="h-5 w-5 text-[#FF6B00]" />
                  <h3 className="mt-3 font-display text-lg font-bold text-[#082653]">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {v.desc}
                  </p>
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
