import Image from "next/image";
import Link from "next/link";
import { BRAND_TAGLINE, PUBLIC_EMAIL } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-[#14243B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block rounded-lg bg-white px-3 py-1.5">
              <Image
                src="/images/ourzen-brand-logo.png"
                alt="OURZEN Technologies"
                width={180}
                height={75}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm font-semibold text-white">
              {BRAND_TAGLINE}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Custom software engineering and practical SaaS products under one
              trusted technology brand.
            </p>
            <p className="mt-3 text-xs text-slate-400">{PUBLIC_EMAIL}</p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FF6B00]">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/products" className="hover:text-white">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products/pos" className="hover:text-white">
                  OURZEN POS
                </Link>
              </li>
              <li>
                <Link href="/products/payroll" className="hover:text-white">
                  OURZEN Payroll
                </Link>
              </li>
              <li>
                <Link href="/request-demo" className="hover:text-white">
                  Request a Demo
                </Link>
              </li>
              <li>
                <Link href="/products/updates" className="hover:text-white">
                  Product Updates
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FF6B00]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/services/custom-software-development" className="hover:text-white">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link href="/services/website-development" className="hover:text-white">
                  Website Development
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-app-development" className="hover:text-white">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link href="/services/saas-development" className="hover:text-white">
                  SaaS Development
                </Link>
              </li>
              <li>
                <Link href="/request-quote" className="hover:text-white">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FF6B00]">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/solutions" className="hover:text-white">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/resources/blog" className="hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/resources/case-studies" className="hover:text-white">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/resources/faqs" className="hover:text-white">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/resources/docs" className="hover:text-white">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FF6B00]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/mission-vision" className="hover:text-white">
                  Mission &amp; Vision
                </Link>
              </li>
              <li>
                <Link href="/our-approach" className="hover:text-white">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-white">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 OURZEN Technologies. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-white">
              Refund &amp; Cancellation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
