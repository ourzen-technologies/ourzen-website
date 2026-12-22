import type { MetadataRoute } from "next";
import { services } from "@/lib/site-data";

const BASE_URL = "https://www.ourzen.in";

const staticRoutes = [
  "",
  "/products",
  "/products/pos",
  "/products/payroll",
  "/products/updates",
  "/services",
  "/solutions",
  "/resources",
  "/resources/blog",
  "/resources/case-studies",
  "/resources/guides",
  "/resources/faqs",
  "/resources/help-centre",
  "/resources/docs",
  "/company",
  "/about",
  "/team",
  "/careers",
  "/partners",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/cookie-policy",
  "/refund-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-22");
  const serviceRoutes = services.map((s) => `/services/${s.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${BASE_URL}${route || "/"}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/products") || route.startsWith("/services") ? 0.9 : 0.7,
  }));
}
