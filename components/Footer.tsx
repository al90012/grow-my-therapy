import React from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "./Container";

const Footer = () => {
  return (
    <footer className="bg-neutralDark py-12 text-white md:py-16">
      <Container>
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="mb-6 block font-heading text-3xl font-bold"
            >
              Dr. Maya Reynolds
            </Link>
            <p className="mb-8 max-w-md text-neutral-400 leading-relaxed">
              Compassionate, evidence-based therapy for anxiety, trauma, and
              burnout. Helping you find calm, connection, and a path forward in
              Santa Monica, CA.
            </p>
            <div className="flex gap-4">
              {/* Social Media Icons */}
              <div className="relative h-10 w-10 rounded-full bg-white/10 transition-colors hover:bg-accent hover:bg-opacity-100 cursor-pointer overflow-hidden flex items-center justify-center">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="48" height="48" rx="12" fill="#1F3D2B" />
                  <path
                    d="M27 16h4v-5h-4c-3.3 0-5 2-5 5v3h-3v4h3v13h5V23h4l1-4h-5v-2c0-1 .5-1 1-1z"
                    fill="#F5F1E8"
                  />
                </svg>
              </div>
              <div className="relative h-10 w-10 rounded-full bg-white/10 transition-colors hover:bg-accent hover:bg-opacity-100 cursor-pointer overflow-hidden flex items-center justify-center">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="48" height="48" rx="12" fill="#1F3D2B" />

                  <rect
                    x="14"
                    y="14"
                    width="20"
                    height="20"
                    rx="6"
                    stroke="#F5F1E8"
                    strokeWidth="3"
                  />

                  <circle
                    cx="24"
                    cy="24"
                    r="5"
                    stroke="#F5F1E8"
                    strokeWidth="3"
                  />

                  <circle cx="30.5" cy="17.5" r="1.8" fill="#F5F1E8" />
                </svg>
              </div>
              <div className="relative h-10 w-10 rounded-full bg-white/10 transition-colors hover:bg-accent hover:bg-opacity-100 cursor-pointer overflow-hidden flex items-center justify-center">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="48" height="48" rx="12" fill="#1F3D2B" />
                  <circle cx="16" cy="18" r="3" fill="#F5F1E8" />
                  <rect x="13.5" y="22" width="5" height="14" fill="#F5F1E8" />
                  <path
                    d="M24 22h4v2c.8-1.4 2.4-2.4 4.5-2.4 3.5 0 5.5 2.2 5.5 6.4V36h-5v-6.8c0-1.8-.6-3-2.2-3-1.3 0-2 1-2 2.6V36h-5V22z"
                    fill="#F5F1E8"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-lg font-bold text-white">Menu</h4>
            <ul className="space-y-4 text-neutral-400">
              <li>
                <Link
                  href="#about"
                  className="transition-colors hover:text-accent"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="transition-colors hover:text-accent"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="#office"
                  className="transition-colors hover:text-accent"
                >
                  Office
                </Link>
              </li>
              <li>
                <Link
                  href="#faq"
                  className="transition-colors hover:text-accent"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-lg font-bold text-white">Contact</h4>
            <ul className="space-y-4 text-neutral-400">
              <li>
                123 Therapy Blvd, Suite 200
                <br />
                Santa Monica, CA 90401
              </li>
              <li>hello@drmayareynolds.com</li>
              <li>(310) 555-0123</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-neutral-500 md:flex md:justify-between md:text-left">
          <p>
            &copy; {new Date().getFullYear()} Dr. Maya Reynolds. All rights
            reserved.
          </p>
          <div className="mt-4 flex justify-center gap-6 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Good Faith Estimate
            </Link>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-neutral-600">
          <strong>Disclaimer:</strong> This website is for informational
          purposes only. It does not constitute medical advice. Please consult
          with a licensed mental health professional for personalized
          recommendations.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
