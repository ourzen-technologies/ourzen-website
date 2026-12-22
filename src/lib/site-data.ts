export const BRAND_TAGLINE = "One Platform. Endless Possibilities.";
export const PUBLIC_EMAIL = "ourzentechnologies@gmail.com";

export interface NavItem {
  label: string;
  href: string;
  desc?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  items?: NavItem[];
}

export const navGroups: NavGroup[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    items: [
      { label: "All Products", href: "/products", desc: "Explore our SaaS product suite" },
      { label: "OURZEN POS", href: "/products/pos", desc: "Fast billing, orders & store ops" },
      { label: "OURZEN Payroll", href: "/products/payroll", desc: "HR records, attendance & payslips" },
      { label: "Product Updates", href: "/products/updates", desc: "Latest releases & roadmap" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    items: [
      { label: "Custom Software Development", href: "/services/custom-software-development" },
      { label: "Website Development", href: "/services/website-development" },
      { label: "Web Application Development", href: "/services/web-application-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "SaaS Development", href: "/services/saas-development" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "API & System Integration", href: "/services/api-system-integration" },
      { label: "Software Testing & QA", href: "/services/software-testing-qa" },
      { label: "Software Maintenance & Support", href: "/services/software-maintenance-support" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    items: [
      { label: "Solutions by Industry", href: "/solutions#industry" },
      { label: "Solutions by Business Needs", href: "/solutions#business-needs" },
      { label: "Custom Business Solutions", href: "/solutions#custom" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    items: [
      { label: "Blog", href: "/resources/blog" },
      { label: "Case Studies", href: "/resources/case-studies" },
      { label: "Guides & Insights", href: "/resources/guides" },
      { label: "FAQs", href: "/resources/faqs" },
      { label: "Help Centre", href: "/resources/help-centre" },
      { label: "Product Documentation", href: "/resources/docs" },
    ],
  },
  {
    label: "Company",
    href: "/company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Mission & Vision", href: "/mission-vision" },
      { label: "Our Approach", href: "/our-approach" },
      { label: "Our Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/partners" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  benefit: string;
  deliverables: string[];
  idealFor: string[];
  stack: string[];
  process: string[];
}

export const services: ServiceDetail[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    tagline: "Tailored software engineered around your exact business workflows.",
    summary:
      "When off-the-shelf tools force your team into clunky workarounds, we architect and build bespoke systems that fit how your business actually operates—with full IP ownership.",
    benefit: "100% IP ownership & zero bloat",
    deliverables: [
      "Requirements discovery & technical architecture",
      "Role-based access control & audit logging",
      "Scalable backend APIs & relational database design",
      "Automated testing, deployment & handover documentation",
    ],
    idealFor: [
      "Growing operations replacing spreadsheets",
      "Businesses with unique billing or approval flows",
      "Teams needing internal ERP or operations portals",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    process: [
      "Map workflows and operational bottlenecks",
      "Design data model and milestone roadmap",
      "Build modular features with weekly demos",
      "Test, deploy, and provide SLA support",
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    tagline: "Fast, SEO-ready websites built to earn trust and convert leads.",
    summary:
      "We design and build modern corporate websites, marketing sites, and landing systems that load quickly, communicate clearly on every screen, and support organic search growth.",
    benefit: "Sub-second load times & mobile-first UX",
    deliverables: [
      "Responsive, mobile-first marketing & corporate pages",
      "Technical SEO structure, metadata, schema & sitemaps",
      "Lead capture forms connected to your CRM or database",
      "Performance tuning & analytics readiness",
    ],
    idealFor: [
      "B2B companies modernizing their brand presence",
      "Startups launching a clear product or service story",
      "Multi-service businesses separating divisions cleanly",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Vercel"],
    process: [
      "Align messaging, sitemap, and conversion goals",
      "Prototype page hierarchy and visual system",
      "Develop accessible, SEO-ready frontend",
      "Launch with sitemap, analytics, and QA checks",
    ],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    tagline: "Scalable portals, dashboards, and browser-based operations tools.",
    summary:
      "From customer self-service portals to multi-branch internal dashboards, we build responsive web applications designed for daily operational reliability.",
    benefit: "Role-based access & real-time data",
    deliverables: [
      "Interactive dashboards, tables, filters & reporting",
      "Multi-role authentication & permission systems",
      "Real-time notifications & background workflows",
      "API-driven frontend with strict type safety",
    ],
    idealFor: [
      "Distributors building B2B ordering portals",
      "Service firms needing client & project workspaces",
      "Enterprises consolidating legacy tools into one portal",
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma"],
    process: [
      "Define user roles and core daily tasks",
      "Design clean navigation and data workflows",
      "Develop frontend, APIs, and database layer",
      "Verify edge cases, security, and load performance",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "App Development",
    tagline: "Reliable iOS and Android apps built for teams and customers on the move.",
    summary:
      "We build intuitive cross-platform mobile applications with clean navigation, offline resilience, and seamless synchronization with your cloud backend.",
    benefit: "Cross-platform speed & native feel",
    deliverables: [
      "iOS and Android application architecture",
      "Push notifications, offline caching & camera/QR support",
      "Secure backend API & authentication integration",
      "App Store and Google Play release preparation",
    ],
    idealFor: [
      "Field sales, delivery, and service teams",
      "Retail and hospitality brands engaging repeat buyers",
      "SaaS products extending workflows to mobile",
    ],
    stack: ["React Native", "TypeScript", "REST APIs", "PostgreSQL"],
    process: [
      "Validate mobile journeys and offline requirements",
      "Prototype touch-first screens for iOS and Android",
      "Build and test across real device sizes",
      "Publish releases and monitor stability",
    ],
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    shortTitle: "SaaS Development",
    tagline: "Multi-tenant software products built by a team that ships its own SaaS.",
    summary:
      "Because we build and operate OURZEN POS and OURZEN Payroll, we bring firsthand product engineering experience to founders and businesses launching subscription software.",
    benefit: "Production-grade multi-tenant architecture",
    deliverables: [
      "Multi-tenant workspace & subscription architecture",
      "Onboarding flows, billing hooks & admin dashboards",
      "Scalable APIs, webhooks & role-based permissions",
      "Product analytics, docs & release pipeline setup",
    ],
    idealFor: [
      "Founders turning an MVP into a scalable SaaS product",
      "Companies productizing internal tools for external clients",
      "Teams rebuilding an aging single-tenant platform",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Cloud Infra"],
    process: [
      "Scope MVP vs. scale-ready tenant boundaries",
      "Design core user loops and billing model",
      "Ship iteratively with automated checks",
      "Support customer onboarding and feature evolution",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    tagline: "Clear, accessible interfaces that reduce friction and training time.",
    summary:
      "Good design is measurable clarity. We structure information architecture, wireframes, design systems, and interactive prototypes before engineering begins.",
    benefit: "Fewer support tickets & faster adoption",
    deliverables: [
      "User journeys, sitemaps & information architecture",
      "Wireframes and interactive high-fidelity prototypes",
      "Reusable component & design token systems",
      "Accessibility & responsive layout reviews",
    ],
    idealFor: [
      "Complex SaaS or enterprise tools needing simplification",
      "New products aligning stakeholders before coding",
      "Existing websites struggling with mobile usability",
    ],
    stack: ["Figma", "Design Systems", "Tailwind CSS", "WCAG Accessibility"],
    process: [
      "Audit user tasks and friction points",
      "Map flows and low-fidelity wireframes",
      "Craft reusable UI components and states",
      "Hand off clean specs aligned with engineering",
    ],
  },
  {
    slug: "api-system-integration",
    title: "API & System Integration",
    shortTitle: "API & Integration",
    tagline: "Connect billing, inventory, HR, CRM, and payment systems seamlessly.",
    summary:
      "Eliminate manual data re-entry and brittle exports. We build secure REST APIs, webhooks, and middleware that keep your business systems synchronized in real time.",
    benefit: "Unified data across your stack",
    deliverables: [
      "Payment gateway, ERP, CRM & accounting integrations",
      "Custom REST API design with schema validation",
      "Webhook handlers, retry queues & sync monitoring",
      "Data migration scripts and reconciliation tools",
    ],
    idealFor: [
      "Teams copying data manually between tools",
      "Retailers syncing POS sales with accounting systems",
      "Businesses exposing partner or mobile APIs",
    ],
    stack: ["REST APIs", "Webhooks", "Node.js", "TypeScript", "PostgreSQL"],
    process: [
      "Document source and destination data contracts",
      "Design idempotent sync and error-handling logic",
      "Build, test, and verify reconciliation edge cases",
      "Deploy with logging and failure alerts",
    ],
  },
  {
    slug: "software-testing-qa",
    title: "Software Testing & QA",
    shortTitle: "Testing & QA",
    tagline: "Systematic quality checks before software reaches your users.",
    summary:
      "Reduce release regressions and support issues with structured functional, compatibility, regression, and edge-case testing across web and mobile applications.",
    benefit: "Fewer production defects & safer releases",
    deliverables: [
      "Test plans & acceptance criteria checklists",
      "Functional, regression & cross-browser QA runs",
      "Responsive mobile & accessibility verification",
      "Bug reproduction reports & release sign-off notes",
    ],
    idealFor: [
      "Teams preparing a new product or major feature launch",
      "Applications experiencing frequent post-release bugs",
      "Businesses needing independent pre-launch QA review",
    ],
    stack: ["Manual QA", "Automated Checks", "Playwright", "Cross-Browser Testing"],
    process: [
      "Review requirements and critical user journeys",
      "Build targeted functional and edge-case test suites",
      "Execute testing across browsers and screen sizes",
      "Track fixes and verify release readiness",
    ],
  },
  {
    slug: "software-maintenance-support",
    title: "Software Maintenance & Support",
    shortTitle: "Maintenance & Support",
    tagline: "Ongoing reliability, security updates, and steady feature evolution.",
    summary:
      "Software is a living asset. Our SLA support keeps your websites, web apps, and internal platforms secure, fast, and aligned with changing business needs.",
    benefit: "Predictable uptime & rapid issue response",
    deliverables: [
      "Dependency, security & framework upgrades",
      "Bug triage, performance profiling & database tuning",
      "Monitoring, backup checks & incident response",
      "Monthly enhancement hours for new features",
    ],
    idealFor: [
      "Businesses without an in-house engineering team",
      "Teams running mission-critical client portals",
      "Organizations taking over an existing codebase",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "CI/CD", "Cloud Monitoring"],
    process: [
      "Run initial codebase health & security audit",
      "Establish monitoring, backups & SLA priorities",
      "Deliver scheduled updates and bug fixes",
      "Review roadmap improvements every month",
    ],
  },
];

export interface CaseStudy {
  tag: string;
  title: string;
  division: "Products" | "Services";
  problem: string;
  solution: string;
  outcome: string;
  tech: string[];
}

// Illustrative solution scenarios only — no fabricated metrics or client claims (SRS AC-17).
export const caseStudies: CaseStudy[] = [
  {
    tag: "Retail & Operations",
    division: "Products",
    title: "Multi-Branch Retail Billing & Stock Visibility",
    problem:
      "Growing retail stores often struggle with disconnected spreadsheets, slow checkout counters, and delayed end-of-day stock reconciliation.",
    solution:
      "OURZEN POS unifies billing, order tracking, and branch-level reporting into one cloud workflow designed for daily retail operations.",
    outcome: "Representative workflow. Approved client case studies will be published upon clearance.",
    tech: ["OURZEN POS", "Next.js", "PostgreSQL", "REST APIs"],
  },
  {
    tag: "Workforce & Finance",
    division: "Products",
    title: "Structured Payroll & Attendance Management",
    problem:
      "Manual spreadsheet calculations for attendance, deductions, and monthly payslips create repetitive work and avoidable reconciliation errors.",
    solution:
      "OURZEN Payroll centralizes employee records, attendance tracking, configurable salary structures, and itemized PDF payslip generation.",
    outcome: "Representative workflow. Approved client case studies will be published upon clearance.",
    tech: ["OURZEN Payroll", "TypeScript", "Next.js", "Prisma"],
  },
  {
    tag: "Custom SaaS",
    division: "Services",
    title: "B2B Ordering & Operations Portal",
    problem:
      "Wholesale and distribution teams handling orders across phone and chat messages frequently face missed items, pricing confusion, and delayed invoicing.",
    solution:
      "A custom B2B web portal built by OURZEN provides live catalog pricing, structured order tracking, and clean invoice workflows.",
    outcome: "Representative workflow. Approved client case studies will be published upon clearance.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "REST APIs"],
  },
];

export const blogPosts = [
  {
    category: "Architecture & Strategy",
    date: "December 2026",
    readTime: "5 min read",
    title: "Buy vs. Build: When to Use Ready SaaS vs. Custom Software",
    excerpt:
      "A practical decision framework for growing businesses deciding between adopting a SaaS product like OURZEN POS or commissioning custom development.",
  },
  {
    category: "Retail Technology",
    date: "December 2026",
    readTime: "4 min read",
    title: "How Real-Time Branch Sync Prevents Retail Stockouts",
    excerpt:
      "Why spreadsheet-based end-of-day reconciliation breaks down past two stores—and how cloud POS workflows keep every counter aligned.",
  },
  {
    category: "Workforce Ops",
    date: "December 2026",
    readTime: "6 min read",
    title: "Eliminating Monthly Payroll Errors With Structured Salary Rules",
    excerpt:
      "Moving from ad-hoc Excel formulas to repeatable attendance, deduction, and payslip workflows saves days of finance effort every month.",
  },
  {
    category: "SaaS Engineering",
    date: "December 2026",
    readTime: "7 min read",
    title: "Designing Multi-Tenant SaaS Products That Don’t Require a Rewrite",
    excerpt:
      "Key database, authorization, and onboarding choices we apply when building both OURZEN products and client SaaS platforms.",
  },
];

export const guides = [
  {
    title: "Digital Transformation Checklist for Growing Businesses",
    type: "Operations Guide",
    summary:
      "Identify which manual workflows to automate first—billing, attendance, customer portals, or reporting—based on weekly hours saved.",
  },
  {
    title: "Website & Technical SEO Launch Blueprint",
    type: "Web Development Guide",
    summary:
      "Essential metadata, structured data, sitemap, performance, and mobile UX checks every business website should pass before going live.",
  },
  {
    title: "Scoping a Custom Software Project Without Surprises",
    type: "Project Planning Guide",
    summary:
      "How to turn operational pain points into clear milestones, user roles, integration contracts, and realistic delivery timelines.",
  },
  {
    title: "Preparing Your Retail Team for a POS Rollout",
    type: "Product Onboarding Guide",
    summary:
      "Catalog cleanup, barcode standards, cashier training, and day-one reconciliation steps for a smooth OURZEN POS switch.",
  },
];
