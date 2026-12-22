"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navGroups } from "@/lib/site-data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [openDesktopGroup, setOpenDesktopGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDesktopGroup(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDesktopGroup(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/images/ourzen-brand-logo.png"
            alt="OURZEN Technologies Logo"
            width={220}
            height={92}
            className="h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop 6-category navigation (click, keyboard & hover accessible) */}
        <nav ref={navRef} className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {navGroups.map((group) => {
            const isOpen = openDesktopGroup === group.label;
            return (
              <div key={group.label} className="relative">
                {group.items ? (
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDesktopGroup(isOpen ? null : group.label)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      isOpen
                        ? "bg-[#F3F6FA] text-[#FF6B00]"
                        : "text-[#082653] hover:bg-[#F3F6FA] hover:text-[#FF6B00]"
                    }`}
                  >
                    {group.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        isOpen ? "rotate-180 text-[#FF6B00]" : "text-slate-400"
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={group.href}
                    className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold text-[#082653] transition-colors hover:bg-[#F3F6FA] hover:text-[#FF6B00]"
                  >
                    {group.label}
                  </Link>
                )}

                {group.items && isOpen && (
                  <div className="absolute left-0 top-full z-50 w-72 pt-2">
                    <div className="rounded-xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-[#082653]/10">
                      <Link
                        href={group.href}
                        onClick={() => setOpenDesktopGroup(null)}
                        className="mb-1 block border-b border-slate-100 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#FF6B00] hover:bg-[#F3F6FA] rounded-t-lg"
                      >
                        {group.label} Overview →
                      </Link>
                      {group.items.map((item) => (
                        <Link
                          key={item.href + item.label}
                          href={item.href}
                          onClick={() => setOpenDesktopGroup(null)}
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
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden sm:inline-block">
            <Button variant="primary" size="sm">
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#082653] lg:hidden cursor-pointer"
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
                        className="p-2 text-slate-500 cursor-pointer"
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
                  Let&apos;s Talk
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
