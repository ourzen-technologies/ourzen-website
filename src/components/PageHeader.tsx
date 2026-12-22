import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumbs,
  primaryCta,
  secondaryCta,
}: PageHeaderProps) {
  return (
    <section className="border-b border-slate-100 bg-gradient-to-b from-[#F3F6FA] to-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]">
              <li>
                <Link href="/" className="hover:text-[#FF6B00]">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-[#FF6B00]">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-[#082653]">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#082653]/15 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#082653] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#FF6B00]" />
            {eyebrow}
          </div>

          <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#082653] sm:text-5xl">
            {title}{" "}
            {highlight && <span className="text-[#FF6B00]">{highlight}</span>}
          </h1>

          <p className="mt-5 text-pretty text-base leading-relaxed text-[#64748B] sm:text-lg">
            {description}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {primaryCta && (
                <Link href={primaryCta.href}>
                  <Button variant="primary" size="lg">
                    {primaryCta.label}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href}>
                  <Button variant="secondary" size="lg">
                    {secondaryCta.label}
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
