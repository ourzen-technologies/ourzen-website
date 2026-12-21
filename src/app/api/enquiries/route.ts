import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, service, description } = body;

    if (!name || !email || !service || !description) {
      return NextResponse.json(
        { error: "Name, business email, service, and project description are required." },
        { status: 400 }
      );
    }

    const enquiry = await prisma.projectEnquiry.create({
      data: {
        name: String(name).trim(),
        email: String(email).trim(),
        company: company ? String(company).trim() : null,
        service: String(service).trim(),
        description: String(description).trim(),
      },
    });

    return NextResponse.json({ success: true, id: enquiry.id }, { status: 201 });
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      { error: "Unable to submit enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
