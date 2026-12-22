import type { Metadata } from "next";
import Link from "next/link";
import {
  Calculator,
  CalendarCheck2,
  CheckCircle2,
  FileText,
  Lock,
  Users,
  Wallet,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { Card } from "@/components/ui/card";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "OURZEN Payroll — Employee Records, Attendance & Automated Payslips",
  description:
    "OURZEN Payroll simplifies employee records, attendance tracking, salary structures, payroll runs, and PDF payslip generation.",
  path: "/products/payroll",
});

const features = [
  {
    icon: Users,
    title: "Centralized Employee Records",
    desc: "Keep employee profiles, roles, departments, bank details, and compensation history organized in one secure place.",
  },
  {
    icon: CalendarCheck2,
    title: "Attendance & Leave Tracking",
    desc: "Record working days, overtime, absences, and approved leave so every payroll run starts with accurate data.",
  },
  {
    icon: Calculator,
    title: "Automated Salary Calculations",
    desc: "Configure earnings, allowances, and deductions once—let OURZEN Payroll calculate monthly payouts consistently.",
  },
  {
    icon: FileText,
    title: "One-Click PDF Payslips",
    desc: "Generate clean, itemized payslips for every employee and reduce repetitive HR follow-ups on payday.",
  },
  {
    icon: Wallet,
    title: "Salary Structures & History",
    desc: "Track revisions, bonuses, and historical payroll runs with clear auditability for finance teams.",
  },
  {
    icon: Lock,
    title: "Role-Based Privacy",
    desc: "Protect sensitive compensation data with strict admin and HR access controls.",
  },
];

export default function PayrollProductPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="OURZEN Products • HR & Payroll"
          title="OURZEN Payroll for Accurate,"
          highlight="Stress-Free Paydays."
          description="Replace fragile spreadsheets with a structured payroll suite covering employee records, attendance, salary rules, automated runs, and professional payslips."
          primaryCta={{ label: "Request OURZEN Payroll Demo", href: "/request-demo" }}
          secondaryCta={{ label: "View Documentation", href: "/resources/docs" }}
          breadcrumbs={[
            { label: "Products", href: "/products" },
            { label: "OURZEN Payroll" },
          ]}
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Core Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                Built to Save Days Every{" "}
                <span className="text-[#FF6B00]">Payroll Cycle.</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <Card key={f.title} className="p-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F6FA]">
                      <Icon className="h-5 w-5 text-[#FF6B00]" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#082653]">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {f.desc}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#F3F6FA] py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Who It&apos;s For
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653]">
                Ideal for Growing Teams Moving Beyond Excel
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-[#082653]">
                {[
                  "SMBs and services firms managing 10 to 500+ employees",
                  "Retail and multi-site teams tracking shifts and attendance",
                  "Finance and HR leads reducing manual overtime calculation errors",
                  "Companies wanting clean payslip generation and audit history",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                Representative Workflow
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#082653]">
                Structured Monthly Payroll Runs
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Centralize employee records, attendance, configurable salary
                structures, and itemized PDF payslips in one repeatable workflow
                designed to minimize manual spreadsheet errors.
              </p>
              <Link
                href="/resources/case-studies"
                className="mt-5 inline-block text-sm font-bold text-[#FF6B00] hover:underline"
              >
                Explore solution workflows →
              </Link>
            </Card>
          </div>
        </section>

        <CtaBanner
          title="Simplify your next monthly payroll run"
          description="Request a guided demo of OURZEN Payroll tailored to your team size and salary structure."
          primaryLabel="Book Payroll Demo"
          primaryHref="/request-demo"
          secondaryLabel="Explore All Products"
          secondaryHref="/products"
        />
      </main>
      <Footer />
    </div>
  );
}
