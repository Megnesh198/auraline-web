"use client";

import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-neutral-950">
      {/* Full-Screen Background Image (slow luxury zoom) */}
      <div
        className="animate-slow-zoom absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero-bg.jpg')`,
        }}
        role="img"
        aria-label="Modern luxury interior office space"
      />

      {/* Multi-layered Cinematic Dark Overlays */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-neutral-950" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.65)_100%)]" />

      {/* Subtle Architectural Corner Frame Lines */}
      <div className="pointer-events-none absolute inset-6 hidden border border-white/[0.07] md:block lg:inset-10" />

      {/* Center Hero Content */}
      <div className="relative z-10 flex max-w-4xl flex-col items-center px-6 text-center">
        {/* Exact Official AuraLine Monogram SVG */}
        <div className="logo-glow mb-6">
          <svg
            width="230"
            height="115"
            viewBox="0 0 260 130"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="AuraLine Official Logo"
            className="h-auto w-44 sm:w-52 md:w-60"
          >
            {/* Left 'a' circular loop extending diagonally down-right */}
            <path
              d="M102 68C102 89 85 106 64 106C43 106 26 89 26 68C26 47 43 30 64 30C77 30 88.5 36.5 95.5 46.5L145 104"
              stroke="white"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Right 'L' angled peak & horizontal architectural base */}
            <path
              d="M128 44L144 28L206 104H238"
              stroke="white"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Brand Wordmark */}
        <h1 className="font-display hero-text-glow text-4xl font-normal uppercase tracking-[0.32em] text-white sm:text-5xl md:text-[64px]">
          AURALINE
        </h1>

        {/* Subtle Champagne Gold Divider */}
        <div className="my-4 flex items-center gap-3">
          <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C8A97E]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C8A97E]" />
          <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C8A97E]" />
        </div>

        {/* Tagline */}
        <p className="max-w-xl text-sm font-light tracking-[0.09em] text-neutral-200 sm:text-base md:text-lg">
          Bespoke Interior Design &amp; Architectural Consultancy
        </p>

        {/* Dual Action Buttons */}
        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="#gallery"
            className="group relative overflow-hidden border border-white/75 bg-white/10 px-9 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-neutral-950"
          >
            Explore Projects
          </Link>

          <Link
            href="#contact"
            className="border border-[#C8A97E]/60 bg-black/40 px-9 py-3.5 text-xs font-normal uppercase tracking-[0.24em] text-[#E6CFAF] backdrop-blur-md transition-all duration-300 hover:border-[#C8A97E] hover:bg-[#C8A97E]/15 hover:text-white"
          >
            Book Consultation
          </Link>
        </div>
      </div>

      {/* Bottom Minimal Scroll Indicator */}
      <div className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="text-[10px] uppercase tracking-[0.28em] text-neutral-400">
          Scroll
        </span>
        <span className="h-7 w-[1px] bg-gradient-to-b from-[#C8A97E] to-transparent" />
      </div>
    </section>
  );
}