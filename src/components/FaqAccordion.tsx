"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does website or custom software development take?",
    a: "A standard corporate website typically takes 3–5 weeks. Custom web applications and mobile apps range from 8–16 weeks depending on integrations, user roles, and testing scope. We provide a milestone-based schedule before development begins.",
  },
  {
    q: "Do we own the source code and intellectual property?",
    a: "Yes. For all custom website, mobile app, and bespoke software projects, full source code ownership and intellectual property transfer to your business upon project completion.",
  },
  {
    q: "How does project pricing work?",
    a: "We offer fixed-scope pricing for well-defined projects and dedicated sprint-based engagements for evolving platforms. Every proposal includes a transparent breakdown of deliverables, timelines, and support.",
  },
  {
    q: "Do you provide ongoing software maintenance and support?",
    a: "Yes. We offer structured post-launch SLA support covering security updates, performance monitoring, bug fixes, and feature enhancements.",
  },
  {
    q: "Can OURZEN POS be customized for retail or multi-branch operations?",
    a: "OURZEN POS is built to handle Point of Sale billing, order management, and operational visibility out of the box, with API integration options for your existing accounting or inventory workflows.",
  },
  {
    q: "What does OURZEN Payroll include for growing teams?",
    a: "OURZEN Payroll centralizes employee records, attendance tracking, salary structures, payroll processing, and payslip generation in a single, easy-to-manage platform.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="rounded-xl border border-slate-200/90 bg-white shadow-xs transition-shadow hover:shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-bold text-[#082653]">
                {item.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#FF6B00] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#64748B]">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
