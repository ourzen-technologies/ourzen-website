import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  description: "How OURZEN Technologies uses cookies and similar browser storage.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Legal & Trust"
          title="Cookie Policy"
          description="Last updated: December 2026. Learn how cookies and essential browser storage are used on our website."
        />
        <section className="py-16">
          <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-[#64748B] sm:px-6 lg:px-8">
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                1. Essential Cookies
              </h2>
              <p className="mt-2">
                We may use essential cookies or local storage required for core website functionality, security, and reliable form submission.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                2. Managing Preferences
              </h2>
              <p className="mt-2">
                You can control or clear cookies at any time through your browser settings. Disabling essential cookies may affect some interactive features.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#082653]">
                3. Contact
              </h2>
              <p className="mt-2">
                If you have questions about our cookie practices, email <strong className="text-[#082653]">ourzentechnologies@gmail.com</strong>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
