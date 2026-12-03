"use client";

import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070708] pt-14 pb-10 text-white">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top Brand + Logo Strip */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/[0.06] pb-8 sm:flex-row sm:items-center">
          <Link href="/" className="group inline-flex items-center gap-3.5">
            <svg
              width="42"
              height="22"
              viewBox="0 0 260 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="opacity-95 transition-transform duration-300 group-hover:scale-105"
            >
              <path
                d="M102 68C102 89 85 106 64 106C43 106 26 89 26 68C26 47 43 30 64 30C77 30 88.5 36.5 95.5 46.5L145 104"
                stroke="white"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M128 44L144 28L206 104H238"
                stroke="white"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-lg font-medium uppercase tracking-[0.14em] text-white">
                AuraLine
              </span>
              <span className="text-[10px] font-light uppercase tracking-[0.22em] text-[#C8A97E]">
                Design Consultants
              </span>
            </div>
          </Link>

          <p className="text-xs font-light tracking-wide text-neutral-400">
            Bespoke Interior Design &amp; Architectural Consultancy • Balasore,
            Odisha
          </p>
        </div>

        {/* 4-Column Navigation Grid */}
        <div className="grid grid-cols-2 gap-10 pb-12 sm:grid-cols-4 lg:gap-12">
          <div>
            <h4 className="text-[10px] font-medium uppercase tracking-[0.26em] text-neutral-400">
              Our Studio
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs font-light text-neutral-300">
              <li>
                <a
                  href="/careers"
                  className="inline-block cursor-pointer transition hover:text-[#E6CFAF]"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="/locations"
                  className="inline-block cursor-pointer transition hover:text-[#E6CFAF]"
                >
                  View locations
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="inline-block cursor-pointer transition hover:text-[#E6CFAF]"
                >
                  Learn about AuraLine
                </a>
              </li>
            </ul>
          </div>

          <div id="expertise">
            <h4 className="text-[10px] font-medium uppercase tracking-[0.26em] text-neutral-400">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs font-light text-neutral-300">
              <li>
                <a
                  href="/gallery?category=BUNGLOWS+%26+VILLAS"
                  className="inline-block transition hover:text-[#E6CFAF]"
                >
                  Residential Design
                </a>
              </li>
              <li>
                <a
                  href="/gallery?category=COMMERCIAL+BUILDING"
                  className="inline-block transition hover:text-[#E6CFAF]"
                >
                  Commercial Architecture
                </a>
              </li>
              <li>
                <a
                  href="/gallery?category=INTERIOR+DESIGN"
                  className="inline-block transition hover:text-[#E6CFAF]"
                >
                  Interior Consultation
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  className="inline-block transition hover:text-[#E6CFAF]"
                >
                  Space Planning
                </a>
              </li>
            </ul>
          </div>

          <div id="about">
            <h4 className="text-[10px] font-medium uppercase tracking-[0.26em] text-neutral-400">
              About Us
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs font-light text-neutral-300">
              <li>
                <a
                  href="/vision"
                  className="inline-block transition hover:text-[#E6CFAF]"
                >
                  Our Vision
                </a>
              </li>
              <li>
                <a
                  href="/vision"
                  className="inline-block transition hover:text-[#E6CFAF]"
                >
                  Ethics &amp; Sustainability
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-medium uppercase tracking-[0.26em] text-neutral-400">
              Follow Us
            </h4>
            <div className="mt-4 flex items-center gap-4 text-neutral-300">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center border border-white/10 text-xs transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
              >
                f
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center border border-white/10 text-xs transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
              >
                ◎
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-[10px] font-light text-neutral-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/#contact-form"
              className="transition hover:text-neutral-300"
            >
              Terms of Use
            </Link>
            <a
              href="/careers"
              className="cursor-pointer transition hover:text-neutral-300"
            >
              Careers
            </a>
            <Link
              href="/#contact-form"
              className="transition hover:text-neutral-300"
            >
              Privacy
            </Link>
            <a href="/gallery" className="transition hover:text-neutral-300">
              Site Map
            </a>
          </div>

          <p className="text-neutral-500">
            © 2027 AuraLine Design Consultancy. All rights reserved. Designed by{" "}
            <a
              href="https://gsvedatech.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 underline decoration-[#C8A97E]/60 underline-offset-4 transition hover:text-[#E6CFAF]"
            >
              GSvedaTech
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}