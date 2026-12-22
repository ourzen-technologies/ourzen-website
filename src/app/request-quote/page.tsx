import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/EnquiryForm";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Request a Quote — Custom Software & Development Services",
  description:
    "Tell OURZEN Technologies about your website, web app, mobile app, custom software, or SaaS project to receive a clear scope and quote.",
  path: "/request-quote",
});

export default function RequestQuotePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Technology Services"
          title="Request a"
          highlight="Project Quote."
          description="Share your project goals, required capabilities, and expected timeline. Our engineering team will review your requirements and respond with next steps."
          breadcrumbs={[
            { label: "Services", href: "/services" },
            { label: "Request a Quote" },
          ]}
        />

        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-6 lg:col-span-5">
              <Card className="p-7">
                <h2 className="font-display text-xl font-bold text-[#082653]">
                  How Our Estimation Works
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-[#64748B]">
                  {[
                    "Discovery call to confirm scope and technical priorities",
                    "Clear breakdown of deliverables and milestones",
                    "Honest advice on custom build vs. existing SaaS tools",
                    "Full source code ownership terms documented upfront",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8">
                <EnquiryForm
                  mode="quote"
                  defaultTopic="Custom Software Development"
                />
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
