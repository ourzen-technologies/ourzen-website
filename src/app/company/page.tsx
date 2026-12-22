import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Handshake, Mail, Rocket, Target, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Company — About, Team, Careers & Partners",
  description:
    "Learn about OURZEN Technologies—our mission, team, careers, partnerships, and contact details.",
  path: "/company",
});

const companyLinks = [
  { icon: Building2, title: "About Us", desc: "Who we are and why we run both a services division and a SaaS product suite.", href: "/about" },
  { icon: Target, title: "Mission & Vision", desc: "Our commitment to accessible, maintainable, business-first technology.", href: "/about#mission-vision" },
  { icon: Users, title: "Our Team", desc: "The engineering and product minds behind OURZEN Technologies.", href: "/team" },
  { icon: Rocket, title: "Careers", desc: "Join a practical engineering team building real software products.", href: "/careers" },
  { icon: Handshake, title: "Partners", desc: "Technology, implementation, and reseller partnership opportunities.", href: "/partners" },
  { icon: Mail, title: "Contact Us", desc: "Enquire about custom development, OURZEN POS, or OURZEN Payroll.", href: "/contact" },
];

export default function CompanyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="OURZEN Technologies"
          title="Built for Long-Term"
          highlight="Trust & Partnership."
          description="One parent technology brand uniting two focused divisions: Technology Services for clients and our own SaaS software products."
          primaryCta={{ label: "Contact Us", href: "/contact" }}
          secondaryCta={{ label: "About Us", href: "/about" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {companyLinks.map((item) => {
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
                      Explore {item.title} <ArrowRight className="h-4 w-4" />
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
