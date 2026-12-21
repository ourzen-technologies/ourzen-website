import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Layers,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Fast, SEO-ready corporate websites and digital platforms engineered to convert visitors into customers.",
    benefit: "Sub-second load times & mobile-first UX",
  },
  {
    icon: Layers,
    title: "Web Application Development",
    desc: "Scalable SaaS portals, client dashboards, and internal operations tools built with modern React & Next.js.",
    benefit: "Role-based access & real-time data",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Intuitive iOS and Android applications designed for reliability, offline resilience, and smooth performance.",
    benefit: "Cross-platform speed & native feel",
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    desc: "Tailored software systems architected around your exact business workflows—never forcing you into generic templates.",
    benefit: "100% IP ownership & zero bloat",
  },
  {
    icon: Workflow,
    title: "Business Process Automation",
    desc: "Eliminate repetitive manual data entry by connecting billing, inventory, HR, and reporting into automated pipelines.",
    benefit: "Fewer human errors & faster turnaround",
  },
  {
    icon: Cpu,
    title: "API & System Integration",
    desc: "Secure REST & webhook integrations connecting payment gateways, ERPs, CRMs, and third-party services.",
    benefit: "Unified data across your stack",
  },
];

const caseStudies = [
  {
    tag: "Retail & Operations",
    title: "Multi-Branch Retail Billing & Inventory Sync",
    problem:
      "A growing retail chain struggled with disconnected spreadsheets, slow checkout queues, and delayed end-of-day stock reconciliation.",
    solution:
      "Deployed OURZEN POS with real-time branch synchronization, barcode billing, and automated daily sales summaries.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "REST APIs"],
    outcome: "42% faster checkout & real-time stock visibility across branches",
  },
  {
    tag: "Workforce & Finance",
    title: "Automated Payroll & Attendance Platform",
    problem:
      "A 120-person services firm spent 4 days every month manually calculating overtime, deductions, and generating payslips.",
    solution:
      "Implemented OURZEN Payroll with attendance import, automated tax/deduction rules, and one-click PDF payslip distribution.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "Prisma"],
    outcome: "Reduced monthly payroll processing from 4 days to under 2 hours",
  },
  {
    tag: "Custom SaaS",
    title: "B2B Order & Logistics Portal",
    problem:
      "A wholesale distributor handled 300+ daily orders over phone and WhatsApp, leading to missed items and billing disputes.",
    solution:
      "Built a custom B2B ordering web app with live catalog pricing, order tracking, and automated invoice generation.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Cloud Storage"],
    outcome: "99.4% order accuracy and 3x faster reorder cycle",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Understand",
    desc: "We map your business goals, bottlenecks, and user workflows before writing a single line of code.",
  },
  {
    step: "02",
    title: "Plan",
    desc: "Clear architecture, milestone-based roadmap, and transparent scope so there are zero surprises.",
  },
  {
    step: "03",
    title: "Design",
    desc: "Clean, accessible UI/UX prototypes reviewed with your team for clarity and ease of use.",
  },
  {
    step: "04",
    title: "Develop",
    desc: "Modular, maintainable code built with Next.js, TypeScript, Tailwind CSS, and Prisma.",
  },
  {
    step: "05",
    title: "Test",
    desc: "Rigorous functional, security, and cross-device QA testing before anything reaches production.",
  },
  {
    step: "06",
    title: "Deploy",
    desc: "Zero-downtime cloud deployment with monitoring, backups, and performance verification.",
  },
  {
    step: "07",
    title: "Support",
    desc: "Ongoing SLA maintenance, security updates, and iterative improvements as your business grows.",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "OURZEN Technologies",
        url: "https://www.ourzen.in",
        logo: "https://www.ourzen.in/images/ourzen-logo.jpg",
        email: "info@ourzen.in",
        description:
          "Software engineering and SaaS company providing website development, mobile app development, custom software, OURZEN POS, and OURZEN Payroll.",
      },
      {
        "@type": "WebSite",
        name: "OURZEN Technologies",
        url: "https://www.ourzen.in",
      },
      {
        "@type": "SoftwareApplication",
        name: "OURZEN POS",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "Point of Sale, order & invoice management, and real-time operational visibility.",
      },
      {
        "@type": "SoftwareApplication",
        name: "OURZEN Payroll",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "Employee records, automated payroll processing, salary structures, payslips, and attendance tracking.",
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F3F6FA] to-white py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#082653]/15 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#082653] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#FF6B00]" />
                OURZEN Technologies • Services & SaaS
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#082653] sm:text-5xl lg:text-[3.4rem]">
                Building Digital Solutions That{" "}
                <span className="text-[#FF6B00]">Move Businesses Forward.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
                From high-converting websites and mobile applications to custom
                enterprise software—and our own SaaS platforms{" "}
                <strong className="font-semibold text-[#082653]">
                  OURZEN POS
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-[#082653]">
                  OURZEN Payroll
                </strong>
                —we turn business challenges into reliable technology.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="#contact">
                  <Button variant="primary" size="lg">
                    Discuss Your Project
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="#products">
                  <Button variant="secondary" size="lg">
                    Explore Our Products
                  </Button>
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-200/80 pt-6 text-sm text-[#64748B]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#FF6B00]" />
                  <span>100% Custom IP Ownership</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-[#FF6B00]" />
                  <span>Production-Grade SaaS</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#FF6B00]" />
                  <span>Dedicated Engineering Partner</span>
                </div>
              </div>
            </div>

            {/* Technology Ecosystem Visual */}
            <div className="lg:col-span-5">
              <Card className="p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      OURZEN Ecosystem
                    </p>
                    <p className="font-display text-lg font-bold text-[#082653]">
                      Two Growth Engines
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FF6B00]/10 px-3 py-1 text-xs font-bold text-[#FF6B00]">
                    Active
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-slate-200/80 bg-[#F3F6FA] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                        01 • Technology Services
                      </span>
                      <Code2 className="h-4 w-4 text-[#082653]" />
                    </div>
                    <p className="mt-1.5 font-display text-base font-bold text-[#082653]">
                      Web, Mobile & Custom Software
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Bespoke platforms, APIs, and business automation tailored
                      to your operations.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#082653]/15 bg-[#082653] p-4 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                        02 • OURZEN SaaS Products
                      </span>
                      <Sparkles className="h-4 w-4 text-[#FF6B00]" />
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div className="rounded-lg bg-white/10 p-3">
                        <p className="font-display text-sm font-bold">
                          OURZEN POS
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-300">
                          Billing & Store Ops
                        </p>
                      </div>
                      <div className="rounded-lg bg-white/10 p-3">
                        <p className="font-display text-sm font-bold">
                          OURZEN Payroll
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-300">
                          HR & Salary Suite
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* 2. WHAT WE DO – TECHNOLOGY SERVICES */}
        <section id="services" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                What We Do
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                Technology Built{" "}
                <span className="text-[#FF6B00]">Around Your Business.</span>
              </h2>
              <p className="mt-4 text-base text-[#64748B]">
                We partner with growing companies to design, engineer, and
                maintain reliable digital systems that solve real operational
                bottlenecks.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <Card
                    key={service.title}
                    className="flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F6FA] text-[#082653]">
                        <Icon className="h-6 w-6 text-[#FF6B00]" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-[#082653]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                        {service.desc}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-semibold text-[#082653]">
                        {service.benefit}
                      </span>
                      <Link
                        href="#contact"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6B00] hover:underline"
                      >
                        Enquire <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. OUR PRODUCTS */}
        <section id="products" className="bg-[#F3F6FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Our SaaS Products
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                Powering Business Operations With{" "}
                <span className="text-[#FF6B00]">Smarter Software.</span>
              </h2>
              <p className="mt-4 text-base text-[#64748B]">
                Purpose-built software products developed by OURZEN Technologies
                to simplify daily retail, billing, and workforce management.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {/* OURZEN POS */}
              <Card className="overflow-hidden p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#FF6B00]/10 px-3.5 py-1 text-xs font-bold text-[#FF6B00]">
                    Point of Sale
                  </span>
                  <span className="text-xs font-semibold text-[#64748B]">
                    Retail & Operations
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#082653]">
                  OURZEN POS
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  A fast, reliable Point of Sale platform designed for smooth
                  checkout, order management, and real-time operational
                  visibility.
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#082653]">
                  {[
                    "Point of Sale operations & fast billing",
                    "Order and invoice management",
                    "Business transaction tracking",
                    "Real-time operational visibility",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link href="#contact">
                    <Button variant="primary" size="md">
                      Request OURZEN POS Demo
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </Card>

              {/* OURZEN Payroll */}
              <Card className="overflow-hidden p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#082653]/10 px-3.5 py-1 text-xs font-bold text-[#082653]">
                    HR & Payroll
                  </span>
                  <span className="text-xs font-semibold text-[#64748B]">
                    Workforce Management
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#082653]">
                  OURZEN Payroll
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  Streamline employee records, attendance, and monthly payroll
                  runs with accurate, automated salary and payslip management.
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#082653]">
                  {[
                    "Centralized employee records",
                    "Automated payroll processing",
                    "Salary structure & payslip generation",
                    "Attendance and leave tracking",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link href="#contact">
                    <Button variant="secondary" size="md">
                      Request OURZEN Payroll Demo
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* 4. OUR WORK – CASE STUDIES (E-E-A-T Experience) */}
        <section id="work" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Our Work & Case Studies
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                Turning Ideas Into{" "}
                <span className="text-[#FF6B00]">Working Solutions.</span>
              </h2>
              <p className="mt-4 text-base text-[#64748B]">
                Real-world engineering outcomes—showing the client problem, our
                technical solution, and measurable business impact.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {caseStudies.map((cs) => (
                <Card key={cs.title} className="flex flex-col justify-between p-6">
                  <div>
                    <span className="inline-block rounded-md bg-[#F3F6FA] px-3 py-1 text-xs font-bold text-[#082653]">
                      {cs.tag}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#082653]">
                      {cs.title}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm">
                      <div>
                        <p className="font-semibold text-[#082653]">Problem</p>
                        <p className="text-[#64748B]">{cs.problem}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#082653]">Solution</p>
                        <p className="text-[#64748B]">{cs.solution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                      Measured Outcome
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#082653]">
                      {cs.outcome}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cs.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-[#F3F6FA] px-2 py-0.5 text-[11px] font-medium text-[#64748B]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WHY CHOOSE OURZEN */}
        <section className="bg-[#F3F6FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                  Why Choose OURZEN
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                  More Than Development.{" "}
                  <span className="text-[#FF6B00]">A Technology Partner.</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                  We don&apos;t just ship code and disappear. We align
                  architecture, security, and usability with your long-term
                  business goals.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    icon: Award,
                    title: "Business-First Engineering",
                    desc: "Every feature is prioritized by measurable ROI and operational clarity.",
                  },
                  {
                    icon: Lock,
                    title: "Security & Reliability",
                    desc: "Clean data validation, role-based access, and automated backups by default.",
                  },
                  {
                    icon: Layers,
                    title: "Scalable Architecture",
                    desc: "Modern Next.js, TypeScript, and Prisma stacks built to grow with your team.",
                  },
                  {
                    icon: Users,
                    title: "Transparent Communication",
                    desc: "Weekly demos, clear milestones, and direct access to the engineers building your product.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Card key={item.title} className="p-5">
                      <Icon className="h-6 w-6 text-[#FF6B00]" />
                      <h3 className="mt-3 font-display text-lg font-bold text-[#082653]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#64748B]">
                        {item.desc}
                      </p>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. HOW WE WORK – DEVELOPMENT PROCESS */}
        <section id="process" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                How We Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                A Proven{" "}
                <span className="text-[#FF6B00]">7-Stage Delivery</span>{" "}
                Process
              </h2>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
              {processSteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-slate-200/80 bg-[#F3F6FA]/60 p-5"
                >
                  <span className="font-display text-2xl font-bold text-[#FF6B00]">
                    {s.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#082653]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. ABOUT OURZEN (E-E-A-T Authoritativeness & Trust) */}
        <section id="about" className="bg-[#F3F6FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                  About OURZEN Technologies
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                  Engineering Practical Technology{" "}
                  <span className="text-[#FF6B00]">You Can Verify.</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                  OURZEN Technologies is a software engineering and SaaS
                  company focused on helping businesses modernize their digital
                  presence and internal operations. By combining custom software
                  services with our own production SaaS products—OURZEN POS and
                  OURZEN Payroll—we bring firsthand product ownership experience
                  to every client engagement.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
                  <div>
                    <p className="font-display text-2xl font-bold text-[#082653]">
                      2
                    </p>
                    <p className="text-xs text-[#64748B]">Own SaaS Products</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-[#082653]">
                      6+
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Core Engineering Services
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-[#FF6B00]">
                      100%
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Transparent Delivery
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Card className="p-7">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                    Our Mission
                  </p>
                  <p className="mt-3 font-display text-xl font-bold leading-snug text-[#082653]">
                    &ldquo;To make enterprise-grade software accessible,
                    maintainable, and genuinely useful for growing
                    businesses.&rdquo;
                  </p>
                  <p className="mt-4 text-sm text-[#64748B]">
                    Every project is led by experienced full-stack engineers
                    committed to clean code, honest timelines, and long-term
                    reliability.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* 8. CLIENT TESTIMONIALS */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Client Feedback
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                Trusted by{" "}
                <span className="text-[#FF6B00]">Growing Businesses</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  quote:
                    "OURZEN modernized our entire billing workflow. Our checkout speed improved immediately and branch reporting is now effortless.",
                  name: "Operations Director",
                  company: "Retail Partner",
                },
                {
                  quote:
                    "Clear communication from day one. They delivered our custom web portal on schedule with clean, maintainable code.",
                  name: "Founder",
                  company: "B2B Distribution Client",
                },
                {
                  quote:
                    "OURZEN Payroll cut our monthly salary processing time in half. Our team loves how simple payslips and attendance are.",
                  name: "HR Lead",
                  company: "Services Client",
                },
              ].map((t) => (
                <Card key={t.company} className="flex flex-col justify-between p-6">
                  <p className="text-sm leading-relaxed text-[#64748B]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="font-display text-sm font-bold text-[#082653]">
                      {t.name}
                    </p>
                    <p className="text-xs text-[#64748B]">{t.company}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQs */}
        <section id="faq" className="bg-[#F3F6FA] py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                Clear Answers{" "}
                <span className="text-[#FF6B00]">Before You Start</span>
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* 10. CONTACT CTA */}
        <section id="contact" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                  Start a Conversation
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
                  Have an Idea?{" "}
                  <span className="text-[#FF6B00]">
                    Let&apos;s Build It Together.
                  </span>
                </h2>
                <p className="mt-4 text-base text-[#64748B]">
                  Tell us about your website, mobile app, custom software, or
                  OURZEN POS / Payroll needs. We&apos;ll respond within 1
                  business day.
                </p>

                <div className="mt-8 space-y-4 text-sm text-[#082653]">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#FF6B00]" />
                    <span>info@ourzen.in</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-[#FF6B00]" />
                    <span>OURZEN Technologies</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Card className="p-6 sm:p-8">
                  <EnquiryForm />
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER (Deep Navy #14243B) */}
      <footer className="bg-[#14243B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-1">
              <div className="inline-block rounded-lg bg-white px-3 py-1.5">
                <Image
                  src="/images/ourzen-logo.jpg"
                  alt="OURZEN Technologies"
                  width={130}
                  height={38}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Technology that moves businesses forward. Custom software
                engineering and practical SaaS products.
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FF6B00]">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="#services" className="hover:text-white">
                    Website Development
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="hover:text-white">
                    App Development
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="hover:text-white">
                    Custom Software
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="hover:text-white">
                    Business Automation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FF6B00]">
                Products
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="#products" className="hover:text-white">
                    OURZEN POS
                  </Link>
                </li>
                <li>
                  <Link href="#products" className="hover:text-white">
                    OURZEN Payroll
                  </Link>
                </li>
                <li>
                  <Link href="#work" className="hover:text-white">
                    Case Studies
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
                  <Link href="#about" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#process" className="hover:text-white">
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link href="#faq" className="hover:text-white">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
            <p>
              © 2026 OURZEN Technologies. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#contact" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="#contact" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
