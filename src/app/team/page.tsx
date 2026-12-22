import type { Metadata } from "next";
import { Code2, Layers, ShieldCheck, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Team — Engineering & Product Leadership",
  description:
    "Meet the engineering, product, design, and delivery teams behind OURZEN Technologies.",
  path: "/team",
});

const disciplines = [
  {
    icon: Code2,
    role: "Software Engineering",
    desc: "Full-stack engineers specializing in Next.js, TypeScript, Node.js, PostgreSQL, Prisma, and API architecture.",
  },
  {
    icon: Layers,
    role: "Product & SaaS Team",
    desc: "Focused builders continuously evolving OURZEN POS and OURZEN Payroll based on real operational feedback.",
  },
  {
    icon: Users,
    role: "UI/UX & Frontend",
    desc: "Design-minded engineers focused on clarity, accessibility, mobile usability, and fast page performance.",
  },
  {
    icon: ShieldCheck,
    role: "QA & Support",
    desc: "Dedicated quality assurance and SLA support ensuring reliable releases and responsive post-launch help.",
  },
];

export default function TeamPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Our Team"
          title="Builders, Engineers &"
          highlight="Problem Solvers."
          description="Every OURZEN project and SaaS product is led directly by experienced engineers and product specialists committed to clean code and honest timelines."
          primaryCta={{ label: "Join Our Team", href: "/careers" }}
          secondaryCta={{ label: "Contact Us", href: "/contact" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {disciplines.map((d) => {
                const Icon = d.icon;
                return (
                  <Card key={d.role} className="p-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F6FA]">
                      <Icon className="h-5 w-5 text-[#FF6B00]" />
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold text-[#082653]">
                      {d.role}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {d.desc}
                    </p>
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
