import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  title = "Ready to move your business forward?",
  description = "Speak with our team about OURZEN POS, OURZEN Payroll, or a custom software solution tailored to your operations.",
  primaryLabel = "Contact Us",
  primaryHref = "/contact",
  secondaryLabel = "Explore All Products",
  secondaryHref = "/products",
}: CtaBannerProps) {
  return (
    <section className="bg-[#082653] py-16 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base text-slate-300">{description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href={primaryHref}>
            <Button variant="primary" size="lg">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href={secondaryHref}>
            <Button
              variant="secondary"
              size="lg"
              className="border-white/30 text-white hover:bg-white hover:text-[#082653]"
            >
              {secondaryLabel}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
