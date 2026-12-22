import type { MetadataRoute } from "next";
import { services } from "@/lib/site-data";

const BASE_URL = "https://www.ourzen.in";

interface RouteEntry {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}

const staticRoutes: RouteEntry[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/products/pos", changeFrequency: "weekly", priority: 0.9 },
  { path: "/products/payroll", changeFrequency: "weekly", priority: 0.9 },
  { path: "/products/updates", changeFrequency: "monthly", priority: 0.6 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/solutions", changeFrequency: "monthly", priority: 0.8 },
  { path: "/resources", changeFrequency: "monthly", priority: 0.7 },
  { path: "/resources/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/resources/case-studies", changeFrequency: "monthly", priority: 0.8 },
  { path: "/resources/guides", changeFrequency: "monthly", priority: 0.7 },
  { path: "/resources/faqs", changeFrequency: "monthly", priority: 0.6 },
  { path: "/resources/help-centre", changeFrequency: "monthly", priority: 0.6 },
  { path: "/resources/docs", changeFrequency: "monthly", priority: 0.6 },
  { path: "/company", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/mission-vision", changeFrequency: "monthly", priority: 0.7 },
  { path: "/our-approach", changeFrequency: "monthly", priority: 0.7 },
  { path: "/team", changeFrequency: "monthly", priority: 0.6 },
  { path: "/careers", changeFrequency: "monthly", priority: 0.6 },
  { path: "/partners", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/request-demo", changeFrequency: "monthly", priority: 0.85 },
  { path: "/request-quote", changeFrequency: "monthly", priority: 0.85 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cookie-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/refund-policy", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-22");
  const serviceRoutes: RouteEntry[] = services.map((s) => ({
    path: `/services/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes].map((entry) => ({
    url: `${BASE_URL}${entry.path || "/"}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
