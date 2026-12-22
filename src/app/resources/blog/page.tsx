import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";
import { blogPosts } from "@/lib/site-data";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Software, SaaS & Operations Insights",
  description:
    "Practical articles from the OURZEN Technologies engineering and product teams on software architecture, POS workflows, and payroll automation.",
  path: "/resources/blog",
});

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="OURZEN Blog"
          title="Engineering Insights &"
          highlight="Practical Guides."
          description="Lessons learned from building both custom software for growing businesses and our own SaaS products—OURZEN POS and OURZEN Payroll."
          primaryCta={{ label: "Explore Case Studies", href: "/resources/case-studies" }}
          secondaryCta={{ label: "Guides & Insights", href: "/resources/guides" }}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {blogPosts.map((post) => (
                <Card key={post.title} className="flex flex-col justify-between p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                      <span className="rounded-full bg-[#FF6B00]/10 px-3 py-1 text-[#FF6B00]">
                        {post.category}
                      </span>
                      <span className="text-[#64748B]">{post.date}</span>
                      <span className="text-[#64748B]">• {post.readTime}</span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-[#082653]">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B00] hover:underline"
                  >
                    Discuss this topic with our team <ArrowRight className="h-4 w-4" />
                  </Link>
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
