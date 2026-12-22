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
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BRAND_TAGLINE, caseStudies } from "@/lib/site-data";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    href: "/services/website-development",
    desc: "Fast, SEO-ready corporate websites and digital platforms engineered to convert visitors into customers.",
    benefit: "Sub-second load times & mobile-first UX",
  },
  {
    icon: Layers,
    title: "Web Application Development",
    href: "/services/web-application-development",
    desc: "Scalable SaaS portals, client dashboards, and internal operations tools built with modern React & Next.js.",
    benefit: "Role-based access & real-time data",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    href: "/services/mobile-app-development",
    desc: "Intuitive iOS and Android applications designed for reliability, offline resilience, and smooth performance.",
    benefit: "Cross-platform speed & native feel",
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    href: "/services/custom-software-development",
    desc: "Tailored software systems architected around your exact business workflows—never forcing you into generic templates.",
    benefit: "100% IP ownership & zero bloat",
  },
  {
    icon: Workflow,
    title: "SaaS Development",
    href: "/services/saas-development",
    desc: "Multi-tenant software products architected by a team that builds and operates its own SaaS platforms.",
    benefit: "Production-grade SaaS architecture",
  },
  {
    icon: Cpu,
    title: "API & System Integration",
    href: "/services/api-system-integration",
    desc: "Secure REST & webhook integrations connecting payment gateways, ERPs, CRMs, and third-party services.",
    benefit: "Unified data across your stack",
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
        email: "ourzentechnologies@gmail.com",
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
                OURZEN Technologies • {BRAND_TAGLINE}
              </div>

              <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#082653] sm:text-5xl lg:text-[3.4rem]">
                Building Digital Solutions That{" "}
                <span className="text-[#FF6B00]">Move Businesses Forward.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-[#64748B] sm:text-lg">
                We design and build reliable websites, mobile applications, and
                custom software—alongside our own SaaS products,{" "}
                <strong className="font-semibold text-[#082653]">
                  OURZEN POS
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-[#082653]">
                  OURZEN Payroll
                </strong>
                . Practical technology engineered for daily operations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/contact">
                  <Button variant="primary" size="lg">
                    Discuss Your Project
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/products">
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
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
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
                    className="flex h-full flex-col justify-between p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F6FA]">
                        <Icon className="h-6 w-6 text-[#FF6B00]" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#082653]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                        {service.desc}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <span className="text-xs font-semibold text-[#082653]">
                        {service.benefit}
                      </span>
                      <Link
                        href={service.href}
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#FF6B00] hover:underline"
                      >
                        Learn more <ArrowRight className="h-3.5 w-3.5" />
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
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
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
              <Card className="flex h-full flex-col justify-between overflow-hidden p-8 transition-all duration-200 hover:shadow-lg">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#FF6B00]/10 px-3.5 py-1 text-xs font-bold text-[#FF6B00]">
                      Point of Sale
                    </span>
                    <span className="text-xs font-semibold text-[#64748B]">
                      Retail &amp; Hospitality
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#082653]">
                    OURZEN POS
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    A fast, reliable Point of Sale platform designed for smooth
                    checkout, order management, and real-time operational
                    visibility across every counter.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-[#082653]">
                    {[
                      "High-speed billing & checkout workflows",
                      "Order, table, and invoice management",
                      "Centralized transaction tracking",
                      "Real-time branch operational visibility",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                  <Link href="/products/pos">
                    <Button variant="primary" size="md">
                      Explore OURZEN POS
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/request-demo">
                    <Button variant="secondary" size="md">
                      Request Demo
                    </Button>
                  </Link>
                </div>
              </Card>

              {/* OURZEN Payroll */}
              <Card className="flex h-full flex-col justify-between overflow-hidden p-8 transition-all duration-200 hover:shadow-lg">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#082653]/10 px-3.5 py-1 text-xs font-bold text-[#082653]">
                      HR &amp; Payroll
                    </span>
                    <span className="text-xs font-semibold text-[#64748B]">
                      Workforce Management
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#082653]">
                    OURZEN Payroll
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    Streamline employee records, attendance tracking, and monthly
                    payroll runs with structured salary rules and clean PDF
                    payslips.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-[#082653]">
                    {[
                      "Centralized employee directory & records",
                      "Automated monthly payroll processing",
                      "Salary structures & PDF payslip generation",
                      "Attendance and leave tracking",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                  <Link href="/products/payroll">
                    <Button variant="primary" size="md">
                      Explore OURZEN Payroll
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/request-demo">
                    <Button variant="secondary" size="md">
                      Request Demo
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
              <p className="mt-4 text-pretty text-base leading-relaxed text-[#64748B]">
                Representative workflows illustrating how OURZEN products and
                custom engineering address common operational challenges.
                Approved client case studies are published upon release.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {caseStudies.map((cs) => (
                <Card
                  key={cs.title}
                  className="flex h-full flex-col justify-between p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-md bg-[#F3F6FA] px-3 py-1 text-xs font-bold text-[#082653]">
                        {cs.tag}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                        {cs.division}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-[#082653]">
                      {cs.title}
                    </h3>

                    <div className="mt-5 space-y-4 text-sm leading-relaxed">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                          Challenge
                        </p>
                        <p className="mt-1 text-[#334155]">{cs.problem}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                          Approach
                        </p>
                        <p className="mt-1 text-[#334155]">{cs.solution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                      Workflow Status
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {cs.outcome}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cs.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-[#F3F6FA] px-2.5 py-1 text-[11px] font-semibold text-[#082653]"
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

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    icon: Award,
                    title: "Business-First Engineering",
                    desc: "Every feature is prioritized for measurable business value and operational clarity.",
                  },
                  {
                    icon: Lock,
                    title: "Security & Reliability",
                    desc: "Structured validation, role-based access, and dependable deployment practices by default.",
                  },
                  {
                    icon: Layers,
                    title: "Scalable Architecture",
                    desc: "Modern Next.js, TypeScript, and Prisma foundations built to grow with your team.",
                  },
                  {
                    icon: Users,
                    title: "Transparent Communication",
                    desc: "Clear milestones, regular progress updates, and direct access to the engineers building your system.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Card key={item.title} className="flex h-full flex-col p-6">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F6FA]">
                        <Icon className="h-5 w-5 text-[#FF6B00]" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#082653]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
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

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((s, idx) => {
                const isLast = idx === processSteps.length - 1;
                return (
                  <div
                    key={s.step}
                    className={`rounded-2xl border p-6 transition-all duration-200 ${
                      isLast
                        ? "border-[#082653]/15 bg-[#082653] text-white sm:col-span-2 lg:col-span-2 flex flex-col justify-center"
                        : "border-slate-200/80 bg-[#F3F6FA]/70 hover:border-[#FF6B00]/40 hover:bg-white hover:shadow-sm"
                    }`}
                  >
                    <span className="font-display text-2xl font-bold text-[#FF6B00]">
                      {s.step}
                    </span>
                    <h3
                      className={`mt-2.5 font-display text-lg font-bold tracking-tight ${
                        isLast ? "text-white" : "text-[#082653]"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isLast ? "text-slate-300" : "text-[#64748B]"
                      }`}
                    >
                      {s.desc}
                    </p>
                  </div>
                );
              })}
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
                    <p className="text-xs text-[#64748B]">Core SaaS Products</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-[#082653]">
                      9
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Service Capabilities
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-[#FF6B00]">
                      1
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Unified Brand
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

        {/* 8. FAQs */}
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
                    <span>ourzentechnologies@gmail.com</span>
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

      <Footer />
    </div>
  );
}
