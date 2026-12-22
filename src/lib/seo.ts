import type { Metadata } from "next";

export const SITE_URL = "https://www.ourzen.in";
export const SITE_NAME = "OURZEN Technologies";
export const DEFAULT_OG_IMAGE = "/images/ourzen-logo.jpg";

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const canonical = path === "/" ? "/" : path;
  const fullUrl = `${SITE_URL}${canonical === "/" ? "/" : canonical}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
