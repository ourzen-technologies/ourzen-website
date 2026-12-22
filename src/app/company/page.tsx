import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Compass, Handshake, Mail, Rocket, Target, Users } from "lucide-react";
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
  { icon: Target, title: "Mission & Vision", desc: "Our commitment to accessible, maintainable, business-first technology.", href: "/mission-vision" },
  { icon: Compass, title: "Our Approach", desc: "How we discover, design, build, test, deploy, and support software.", href: "/our-approach" },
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
              {companyLinks.map((item, idx) => {
                const Icon = item.icon;
                const isLast = idx === companyLinks.length - 1;
                return (
                  <Card
                    key={item.title}
                    className={`flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                      isLast
                        ? "sm:col-span-2 lg:col-span-3 sm:flex-row sm:items-center sm:gap-8 bg-[#F3F6FA]"
                        : ""
                    }`}
                  >
                    <div className={isLast ? "flex items-start gap-4 sm:items-center" : ""}>
                      <div
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          isLast ? "bg-white shadow-xs" : "bg-[#F3F6FA]"
                        }`}
                      >
                        <Icon className="h-5 w-5 text-[#FF6B00]" />
                      </div>
                      <div className={isLast ? "" : "mt-4"}>
                        <h2 className="font-display text-xl font-bold text-[#082653]">
                          {item.title}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <Link
                      href={item.href}
                      className={`inline-flex shrink-0 items-center gap-1 text-sm font-bold text-[#FF6B00] hover:underline ${
                        isLast ? "mt-4 sm:mt-0" : "mt-6"
                      }`}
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
