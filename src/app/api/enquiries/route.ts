import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ponytail: in-memory per-IP throttle resets on cold start / is per serverless instance;
// upgrade to Upstash Redis rate limiting if enquiry volume or abuse grows.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, company, service, description, privacyAccepted, website } = body;

    // Silent success for bot honeypot fills
    if (website) {
      return NextResponse.json({ success: true }, { status: 201 });
    }

    const cleanName = String(name ?? "").trim();
    const cleanEmail = String(email ?? "").trim();
    const cleanCompany = company ? String(company).trim() : null;
    const cleanService = String(service ?? "").trim();
    const cleanDescription = String(description ?? "").trim();

    if (!cleanName || !cleanEmail || !cleanService || !cleanDescription) {
      return NextResponse.json(
        { error: "Name, business email, topic, and message are required." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    if (privacyAccepted !== true) {
      return NextResponse.json(
        { error: "Please acknowledge the Privacy Policy before submitting." },
        { status: 400 }
      );
    }

    if (
      cleanName.length > 120 ||
      cleanEmail.length > 160 ||
      (cleanCompany && cleanCompany.length > 160) ||
      cleanService.length > 120 ||
      cleanDescription.length > 4000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 }
      );
    }

    const enquiry = await prisma.projectEnquiry.create({
      data: {
        name: cleanName,
        email: cleanEmail,
        company: cleanCompany,
        service: cleanService,
        description: cleanDescription,
      },
    });

    // Optional configurable webhook notification (e.g. Google Apps Script Web App)
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: process.env.ENQUIRY_WEBHOOK_SECRET || "",
          id: enquiry.id,
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany,
          service: cleanService,
          description: cleanDescription,
        }),
      }).catch((err) => console.error("Enquiry webhook failed:", err));
    }

    return NextResponse.json({ success: true, id: enquiry.id }, { status: 201 });
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      { error: "Unable to submit enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
