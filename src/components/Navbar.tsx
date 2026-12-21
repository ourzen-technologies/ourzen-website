import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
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

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#082653] transition-colors hover:text-[#FF6B00]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="#products" className="hidden sm:inline-block">
            <Button variant="secondary" size="sm">
              Explore Products
            </Button>
          </Link>
          <Link href="#contact">
            <Button variant="primary" size="sm">
              Discuss Your Project
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
