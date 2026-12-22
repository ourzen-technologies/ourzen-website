import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/EnquiryForm";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact OURZEN Technologies for custom software development, website or app projects, OURZEN POS, or OURZEN Payroll demos.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Contact Us"
          title="Have an Idea?"
          highlight="Let's Build It Together."
          description="Reach out for a product demo (OURZEN POS or OURZEN Payroll) or to discuss a custom website, mobile app, or software project."
        />

        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-6 lg:col-span-5">
              <Card className="p-7">
                <h2 className="font-display text-xl font-bold text-[#082653]">
                  Direct Contact Details
                </h2>
                <div className="mt-5 space-y-4 text-sm text-[#082653]">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 text-[#FF6B00]" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-[#64748B]">ourzentechnologies@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-[#FF6B00]" />
                    <div>
                      <p className="font-semibold">Company</p>
                      <p className="text-[#64748B]">OURZEN Technologies</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 text-[#FF6B00]" />
                    <div>
                      <p className="font-semibold">Response Time</p>
                      <p className="text-[#64748B]">Within 1 business day</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8">
                <EnquiryForm />
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
