import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Approach — How We Build & Support Software",
  description:
    "Understand the OURZEN Technologies delivery process: discovery, planning, design, development, testing, deployment, and ongoing support.",
  path: "/our-approach",
});

const stages = [
  { step: "01", title: "Discovery", desc: "We understand your goals, current workflows, users, and constraints before proposing a solution." },
  { step: "02", title: "Planning", desc: "We define clear scope, architecture, milestones, and deliverables so expectations stay aligned." },
  { step: "03", title: "UI/UX Design", desc: "Clean, accessible layouts and workflows reviewed with stakeholders before full engineering begins." },
  { step: "04", title: "Development", desc: "Modular, maintainable code built with modern web, mobile, and database technologies." },
  { step: "05", title: "Testing & QA", desc: "Functional, responsive, accessibility, and edge-case checks prior to production release." },
  { step: "06", title: "Deployment", desc: "Controlled launch over HTTPS with verification, monitoring, and rollback readiness." },
  { step: "07", title: "Ongoing Support", desc: "Post-launch updates, bug resolution, and steady enhancements as your business evolves." },
];

export default function OurApproachPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Company • Our Approach"
          title="How We Plan, Build &"
          highlight="Support Software."
          description="A structured, transparent delivery approach applied across both OURZEN SaaS products and custom client engagements."
          breadcrumbs={[
            { label: "Company", href: "/company" },
            { label: "Our Approach" },
          ]}
          primaryCta={{ label: "Request a Quote", href: "/request-quote" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {stages.map((s, idx) => {
                const isLast = idx === stages.length - 1;
                return (
                  <Card
                    key={s.step}
                    className={`p-6 ${
                      isLast
                        ? "sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center sm:gap-8 bg-[#F3F6FA]"
                        : ""
                    }`}
                  >
                    <span className="font-display text-2xl font-bold text-[#FF6B00] shrink-0">
                      {s.step}
                    </span>
                    <div className={isLast ? "mt-2 sm:mt-0" : ""}>
                      <h2 className={`${isLast ? "" : "mt-2"} font-display text-xl font-bold text-[#082653]`}>
                        {s.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {s.desc}
                      </p>
                    </div>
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
