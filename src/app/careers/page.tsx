import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { PUBLIC_EMAIL } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description:
    "Learn about careers at OURZEN Technologies and how to share your profile for future opportunities.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Careers"
          title="Build Practical Software That"
          highlight="Businesses Rely On."
          description="We value clear thinking, clean code, ownership, and direct communication."
          breadcrumbs={[
            { label: "Company", href: "/company" },
            { label: "Careers" },
          ]}
          primaryCta={{ label: "Share Your Profile", href: "/contact" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Card className="p-8 text-center sm:p-10">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F6FA]">
                <Mail className="h-6 w-6 text-[#FF6B00]" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#082653]">
                No Current Open Positions
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#64748B]">
                We don&apos;t have active job openings listed right now. When new
                roles open across engineering, product, design, or support, they
                will be posted here. You&apos;re always welcome to introduce
                yourself via our contact form or at{" "}
                <strong className="text-[#082653]">{PUBLIC_EMAIL}</strong>.
              </p>
              <div className="mt-7 flex justify-center">
                <Link href="/contact">
                  <Button variant="primary" size="md">
                    Introduce Yourself
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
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
