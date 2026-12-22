import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ourzen.in"),
  title: {
    default: "OURZEN Technologies — Custom Software, Apps & Business SaaS",
    template: "%s | OURZEN Technologies",
  },
  description:
    "OURZEN Technologies builds custom software, websites, web apps, mobile apps, and SaaS platforms—alongside our own products: OURZEN POS and OURZEN Payroll.",
  keywords: [
    "OURZEN Technologies",
    "custom software development",
    "website development",
    "web application development",
    "mobile app development",
    "SaaS development",
    "UI/UX design",
    "API integration",
    "software maintenance",
    "OURZEN POS",
    "OURZEN Payroll",
    "business automation",
  ],
  authors: [{ name: "OURZEN Technologies", url: "https://www.ourzen.in" }],
  creator: "OURZEN Technologies",
  publisher: "OURZEN Technologies",
  formatDetection: {
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "OURZEN Technologies — Technology That Moves Businesses Forward",
    description:
      "From websites and mobile applications to custom software and business management platforms, we help businesses turn ideas into practical technology.",
    url: "https://www.ourzen.in/",
    siteName: "OURZEN Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/ourzen-logo.jpg",
        width: 1200,
        height: 630,
        alt: "OURZEN Technologies Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OURZEN Technologies — Custom Software, Apps & Business SaaS",
    description:
      "Website development, mobile apps, custom software, SaaS development, OURZEN POS, and OURZEN Payroll.",
    images: ["/images/ourzen-logo.jpg"],
  },
  icons: {
    icon: "/images/ourzen-logo.jpg",
    apple: "/images/ourzen-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-[#082653] antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
