"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navGroups } from "@/lib/site-data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/ourzen-logo.jpg"
            alt="OURZEN Technologies Logo"
            width={150}
            height={44}
            className="h-11 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop 6-category navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {navGroups.map((group) => (
            <div key={group.label} className="group relative">
              <Link
                href={group.href}
                className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold text-[#082653] transition-colors hover:bg-[#F3F6FA] hover:text-[#FF6B00]"
              >
                {group.label}
                {group.items && (
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:rotate-180 group-hover:text-[#FF6B00]" />
                )}
              </Link>

              {group.items && (
                <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-[#082653]/10">
                    {group.items.map((item) => (
                      <Link
                        key={item.href + item.label}
                        href={item.href}
                        className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#F3F6FA]"
                      >
                        <p className="text-sm font-semibold text-[#082653]">
                          {item.label}
                        </p>
                        {item.desc && (
                          <p className="mt-0.5 text-xs text-[#64748B]">
                            {item.desc}
                          </p>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden sm:inline-block">
            <Button variant="primary" size="sm">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#082653] lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
            {navGroups.map((group) => {
              const isExpanded = openMobileGroup === group.label;
              return (
                <div key={group.label} className="border-b border-slate-100 pb-1 last:border-b-0">
                  <div className="flex items-center justify-between">
                    <Link
                      href={group.href}
                      onClick={() => setMobileOpen(false)}
                      className="block flex-1 py-2.5 text-sm font-semibold text-[#082653]"
                    >
                      {group.label}
                    </Link>
                    {group.items && (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileGroup(isExpanded ? null : group.label)
                        }
                        className="p-2 text-slate-500"
                        aria-label={`Toggle ${group.label} submenu`}
                        aria-expanded={isExpanded}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>
                  {group.items && isExpanded && (
                    <div className="mb-2 space-y-1 pl-3">
                      {group.items.map((item) => (
                        <Link
                          key={item.href + item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm text-[#64748B] hover:bg-[#F3F6FA] hover:text-[#082653]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3">
              <Link href="/contact" onClick={() => setMobileOpen(false)}>
                <Button variant="primary" size="md" className="w-full">
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
