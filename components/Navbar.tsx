"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "./Container";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur-md transition-all">
      <Container>
        <div className="flex items-center justify-between py-6">
          <Link href="/" className="font-heading text-2xl font-bold text-primary">
            Dr. Maya Reynolds
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="#services"
              className="text-neutralDark transition-colors hover:text-primary"
            >
              Services
            </Link>
            <Link
              href="#about"
              className="text-neutralDark transition-colors hover:text-primary"
            >
              About
            </Link>
            <Link
              href="#office"
              className="text-neutralDark transition-colors hover:text-primary"
            >
              Office
            </Link>
            <Link
              href="#faq"
              className="text-neutralDark transition-colors hover:text-primary"
            >
              FAQ
            </Link>
            <button className="btn-primary btn-sm">
              Schedule Consultation
            </button>
          </div>

          <button
            className="rounded-lg p-2 transition-colors hover:bg-secondary md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </Container>

      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-secondary py-4 md:hidden">
          <Container>
            <div className="flex flex-col gap-4">
              <Link
                href="#services"
                className="font-medium text-neutralDark transition-colors hover:text-primary"
              >
                Services
              </Link>
              <Link
                href="#about"
                className="font-medium text-neutralDark transition-colors hover:text-primary"
              >
                About
              </Link>
              <Link
                href="#office"
                className="font-medium text-neutralDark transition-colors hover:text-primary"
              >
                Office
              </Link>
              <Link
                href="#faq"
                className="font-medium text-neutralDark transition-colors hover:text-primary"
              >
                FAQ
              </Link>
              <button className="w-full btn-primary btn-sm">
                Schedule Consultation
              </button>
            </div>
          </Container>
        </div>
      )}
    </nav>
  );
}
