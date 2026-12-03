"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";
import WhatsAppButton from "../components/WhatsAppButton";

const strategyPillars = [
  {
    number: "01",
    tag: "Future-Ready Materials",
    label: "SUSTAINABILITY:",
    text: "Environment-friendly designs that are better for future generations.",
  },
  {
    number: "02",
    tag: "Spatial Creativity",
    label: "INNOVATION:",
    text: "New and unique approach in every design.",
  },
];

const responsibilityPillars = [
  {
    code: "01",
    title: "ECO-CONSCIOUS DESIGN",
    description:
      "Our focus is on materials and techniques that minimize environmental impact. Creating energy-efficient structures is our priority.",
  },
  {
    code: "02",
    title: "PROFESSIONAL INTEGRITY",
    description:
      "At Auraline Design, we prioritize transparency and honesty. Structural safety and legal standards are strictly adhered to on every project.",
  },
];

export default function VisionPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      <Navbar />

      {/* Subtle Architectural Grid Layer */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient Champagne-Gold Glows */}
      <div className="pointer-events-none absolute top-24 left-1/2 h-80 w-[75%] -translate-x-1/2 rounded-full bg-[#C8A97E]/[0.055] blur-3xl" />
      <div className="pointer-events-none absolute bottom-40 right-0 h-72 w-72 rounded-full bg-[#C8A97E]/[0.04] blur-3xl" />

      {/* 1. OUR VISION & PRECISION SECTION */}
      <section className="relative mx-auto max-w-[1440px] px-6 pt-28 pb-20 md:px-12 md:pt-36 md:pb-24">
        {/* Centered Header Block */}
        <div className="mb-14 flex flex-col items-center text-center md:mb-16">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
            <span className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#C8A97E]">
              04 / STRATEGY
            </span>
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
          </div>

          <h1 className="font-display mt-3 text-2xl font-normal uppercase tracking-[0.34em] text-white sm:text-3xl md:text-[38px]">
            OUR VISION
          </h1>

          <p className="mt-3 text-[10px] font-light uppercase tracking-[0.28em] text-neutral-400 sm:text-[11px]">
            DESIGNING THE FUTURE, ONE STRUCTURE AT A TIME.
          </p>

          <div className="mt-5 flex items-center gap-2">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C8A97E]" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#C8A97E]" />
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C8A97E]" />
          </div>
        </div>

        {/* Split Showcase: Left Framed Visual + Right Precision & Strategy */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Framed Architectural Visual */}
          <div className="lg:col-span-6">
            <div className="group relative overflow-hidden border border-white/15 bg-[#0c0c0f] p-2 shadow-[0_28px_70px_rgba(0,0,0,0.9)] transition-all duration-500 hover:border-[#C8A97E]/65">
              {/* Gold Corner Accents */}
              <span className="pointer-events-none absolute top-0 left-0 z-20 h-3.5 w-3.5 border-t border-l border-[#C8A97E]/50 transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-[#C8A97E]" />
              <span className="pointer-events-none absolute right-0 bottom-0 z-20 h-3.5 w-3.5 border-r border-b border-[#C8A97E]/50 transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-[#C8A97E]" />

              <div className="relative overflow-hidden">
                <div
                  className="aspect-[16/10] w-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{
                    backgroundImage: `radial-gradient(circle at 70% 25%, rgba(200, 169, 126, 0.22), transparent 65%), linear-gradient(150deg, #1d1915 0%, #09090b 100%), url('/images/vision-villa.jpg')`,
                  }}
                  role="img"
                  aria-label="AuraLine Architectural Villa Vision"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />

                <div className="pointer-events-none absolute top-3 left-3 border border-white/15 bg-black/75 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.24em] text-[#E6CFAF] backdrop-blur-md">
                  Architectural Strategy
                </div>

                <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-300">
                  <span className="uppercase text-[#E6CFAF]">AuraLine Studio</span>
                  <span className="text-neutral-400">04 / Vision</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Precision & Artistic Excellence + 01 / 02 */}
          <div className="lg:col-span-6">
            <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C8A97E]">
              Core Direction
            </span>
            <h2 className="font-display mt-1.5 text-xl font-normal tracking-wide text-white sm:text-2xl md:text-[26px]">
              Precision &amp; Artistic Excellence
            </h2>

            <p className="mt-4 max-w-xl text-xs font-light leading-[1.85] text-neutral-300 sm:text-[13px]">
              Our vision is not just to build buildings, but to create spaces
              that blend human emotion and structural precision. We integrate
              modern technology and creative art to make every project a
              masterpiece.
            </p>

            {/* Hairline Divider */}
            <div className="my-7 h-px w-full bg-gradient-to-r from-[#C8A97E]/45 via-white/15 to-transparent" />

            {/* 01 Sustainability & 02 Innovation */}
            <div className="space-y-4">
              {strategyPillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="group relative border border-white/10 bg-[#08080b] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8A97E]/55 hover:bg-[#0c0c10]"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 border border-[#C8A97E]/30 bg-[#C8A97E]/10 px-2 py-0.5 text-[10px] font-medium tracking-[0.2em] text-[#E6CFAF]">
                      {pillar.number}
                    </span>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors group-hover:text-[#E6CFAF]">
                          {pillar.label}
                        </span>
                        <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 transition-colors group-hover:text-[#C8A97E]">
                          {pillar.tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-light leading-relaxed text-neutral-400 transition-colors group-hover:text-neutral-300 sm:text-[13px]">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Quote Strip */}
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="border-y border-white/[0.08] bg-[#060608]/80 px-6 py-6 text-center">
          <p className="font-serif text-sm italic font-light tracking-wide text-neutral-300 sm:text-base">
            &ldquo;Architecture is where structural discipline meets timeless
            human emotion.&rdquo;
          </p>
        </div>
      </div>

      {/* 2. ETHICS & SUSTAINABILITY SECTION */}
      <section className="relative mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#C8A97E]" />
              <span className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#C8A97E]">
                05 / RESPONSIBILITY
              </span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-normal uppercase tracking-[0.26em] text-white sm:text-3xl">
              ETHICS &amp; SUSTAINABILITY
            </h2>
          </div>

          <p className="max-w-sm text-xs font-light text-neutral-400">
            Principled engineering, environmental care, and transparent design
            governance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          {responsibilityPillars.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden border border-white/10 bg-[#08080b] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#C8A97E]/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.85)] sm:p-8"
            >
              <span className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#C8A97E] transition-all duration-500 group-hover:w-full" />

              <div className="flex items-center justify-between">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors group-hover:text-[#E6CFAF] sm:text-sm">
                  {item.title}
                </h3>
                <span className="text-[10px] font-medium tracking-[0.24em] text-[#C8A97E]/75">
                  {item.code}
                </span>
              </div>

              <p className="mt-4 text-xs font-light leading-[1.85] text-neutral-400 transition-colors group-hover:text-neutral-300 sm:text-[13px]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Bottom Navigation Action Strip */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8">
          <p className="text-xs font-light text-neutral-400">
            Ready to bring your architectural vision to life?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/expertise"
              className="border border-white/20 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-200 transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
            >
              Our Expertise
            </Link>
            <Link
              href="/#contact-form"
              className="border border-[#C8A97E] bg-[#C8A97E] px-5 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-950 transition hover:bg-[#E6CFAF]"
            >
              Start a Project →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </main>
  );
}