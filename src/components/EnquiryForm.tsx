"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

export type EnquiryMode = "contact" | "demo" | "quote";

const serviceOptions = [
  "Custom Software Development",
  "Website Development",
  "Web Application Development",
  "Mobile App Development",
  "SaaS Development",
  "UI/UX Design",
  "API & System Integration",
  "Software Testing & QA",
  "Software Maintenance & Support",
];

const productOptions = ["OURZEN POS", "OURZEN Payroll"];

const generalOptions = [
  ...productOptions,
  ...serviceOptions,
  "General / Partnership Enquiry",
  "Careers",
];

interface EnquiryFormProps {
  mode?: EnquiryMode;
  defaultTopic?: string;
}

export function EnquiryForm({ mode = "contact", defaultTopic }: EnquiryFormProps) {
  const options =
    mode === "demo"
      ? productOptions
      : mode === "quote"
        ? serviceOptions
        : generalOptions;

  const initialService =
    defaultTopic && options.includes(defaultTopic) ? defaultTopic : options[0];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: initialService,
    businessType: "",
    teamSize: "",
    timeline: "",
    description: "",
    privacyAccepted: false,
    website: "", // honeypot anti-spam field
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const labelByMode =
    mode === "demo"
      ? { service: "Product Interested In *", desc: "Requirements / Questions *", submit: "Request a Demo", done: "Demo Request Received" }
      : mode === "quote"
        ? { service: "Service Required *", desc: "Project Description & Scope *", submit: "Request a Quote", done: "Quote Request Received" }
        : { service: "Enquiry Type / Topic *", desc: "Message / Project Details *", submit: "Submit Enquiry", done: "Enquiry Received" };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.privacyAccepted) {
      setStatus("error");
      setErrorMsg("Please acknowledge the Privacy Policy before submitting.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const extraDetails = [
      form.phone ? `Phone: ${form.phone}` : "",
      mode === "demo" && form.businessType ? `Business type: ${form.businessType}` : "",
      mode === "demo" && form.teamSize ? `Employees / locations: ${form.teamSize}` : "",
      mode === "quote" && form.timeline ? `Expected timeline: ${form.timeline}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const combinedDescription = extraDetails
      ? `${form.description.trim()}\n\n---\n${extraDetails}`
      : form.description.trim();

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          service: form.service,
          description: combinedDescription,
          privacyAccepted: form.privacyAccepted,
          website: form.website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        trackEvent("form_submit_error", { form_type: mode });
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        return;
      }
      trackEvent("form_submit_success", { form_type: mode });
      setReferenceId(data.id ? String(data.id).slice(-8).toUpperCase() : null);
      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: initialService,
        businessType: "",
        teamSize: "",
        timeline: "",
        description: "",
        privacyAccepted: false,
        website: "",
      });
    } catch {
      trackEvent("form_submit_error", { form_type: mode });
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-4 font-display text-xl font-bold text-[#082653]">
          {labelByMode.done}
        </h3>
        <p className="mt-2 text-sm text-[#64748B]">
          Thank you for reaching out to OURZEN Technologies. Our team will
          review your request and get back to you promptly.
        </p>
        {referenceId && (
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#082653]">
            Reference ID: {referenceId}
          </p>
        )}
        <Button
          variant="secondary"
          size="sm"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send Another Request
        </Button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#082653] placeholder:text-slate-400 focus:border-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
      {/* Honeypot field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${mode}`}>Website</label>
        <input
          id={`website-${mode}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`name-${mode}`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082653]"
          >
            Full Name *
          </label>
          <input
            id={`name-${mode}`}
            type="text"
            required
            maxLength={120}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor={`email-${mode}`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082653]"
          >
            Business Email *
          </label>
          <input
            id={`email-${mode}`}
            type="email"
            required
            maxLength={160}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`company-${mode}`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082653]"
          >
            Company Name {mode !== "contact" ? "*" : ""}
          </label>
          <input
            id={`company-${mode}`}
            type="text"
            required={mode !== "contact"}
            maxLength={160}
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company or organization"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor={`phone-${mode}`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082653]"
          >
            Phone Number
          </label>
          <input
            id={`phone-${mode}`}
            type="tel"
            maxLength={32}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Optional (+91 ...)"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className={mode === "contact" ? "sm:col-span-2" : ""}>
          <label
            htmlFor={`service-${mode}`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082653]"
          >
            {labelByMode.service}
          </label>
          <select
            id={`service-${mode}`}
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={inputClass}
          >
            {options.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {mode === "demo" && (
          <div>
            <label
              htmlFor={`business-${mode}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082653]"
            >
              Business Type
            </label>
            <input
              id={`business-${mode}`}
              type="text"
              maxLength={100}
              value={form.businessType}
              onChange={(e) => setForm({ ...form, businessType: e.target.value })}
              placeholder="e.g. Retail, Restaurant, Services"
              className={inputClass}
            />
          </div>
        )}

        {mode === "quote" && (
          <div>
            <label
              htmlFor={`timeline-${mode}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082653]"
            >
              Expected Timeline
            </label>
            <input
              id={`timeline-${mode}`}
              type="text"
              maxLength={100}
              value={form.timeline}
              onChange={(e) => setForm({ ...form, timeline: e.target.value })}
              placeholder="e.g. 4–8 weeks, Q1 2027"
              className={inputClass}
            />
          </div>
        )}
      </div>

      {mode === "demo" && (
        <div>
          <label
            htmlFor={`size-${mode}`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082653]"
          >
            Employees / Locations
          </label>
          <input
            id={`size-${mode}`}
            type="text"
            maxLength={80}
            value={form.teamSize}
            onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
            placeholder="Optional (e.g. 2 branches, 25 staff)"
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label
          htmlFor={`description-${mode}`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#082653]"
        >
          {labelByMode.desc}
        </label>
        <textarea
          id={`description-${mode}`}
          required
          rows={4}
          maxLength={2500}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Tell us about your goals, challenges, and key requirements..."
          className={inputClass}
        />
      </div>

      <label
        htmlFor={`privacy-${mode}`}
        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#64748B] cursor-pointer"
      >
        <input
          id={`privacy-${mode}`}
          type="checkbox"
          required
          checked={form.privacyAccepted}
          onChange={(e) =>
            setForm({ ...form, privacyAccepted: e.target.checked })
          }
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#FF6B00] focus:ring-[#FF6B00]"
        />
        <span>
          I agree that OURZEN Technologies may use these details to respond to
          my enquiry in accordance with the{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-[#082653] underline hover:text-[#FF6B00]"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {errorMsg}
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={status === "submitting"}
      >
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Submitting..." : labelByMode.submit}
      </Button>
    </form>
  );
}
