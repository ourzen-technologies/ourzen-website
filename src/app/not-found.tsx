import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#082653]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#F3F6FA] to-white px-4 py-24">
        <div className="max-w-xl text-center">
          <p className="font-display text-7xl font-bold text-[#FF6B00]">404</p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#082653] sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-[#64748B]">
            The page you&apos;re looking for may have moved or no longer exists.
            Use the links below to get back on track.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/">
              <Button variant="primary" size="md">
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Link href="/products">
              <Button variant="secondary" size="md">
                Products
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="secondary" size="md">
                Services
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="ghost" size="md">
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
