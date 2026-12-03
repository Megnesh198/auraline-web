"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";
import WhatsAppButton from "../components/WhatsAppButton";

interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "Auraline transformed my vision into a living masterpiece. Their attention to precision is unmatched.",
    name: "Biswajit Acharya",
    role: "Businessman, Balasore",
    initials: "BA",
  },
  {
    id: "t-2",
    quote:
      "I felt completely heard. Their cinematic approach made my commercial space truly inspiring.",
    name: "Manish Sarawgi",
    role: "Businessman, Bhubaneswar",
    initials: "MS",
  },
  {
    id: "t-3",
    quote:
      "The commitment from start to finish was exemplary. Truly visionary design.",
    name: "Ankit Verma",
    role: "Verma Hub",
    initials: "AV",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full bg-black text-white">
      <Navbar />

      {/* 1. VISIONARY AURALINE DESIGN FULL-BLEED HERO */}
      <section className="relative flex min-h-[78vh] w-full items-center justify-center overflow-hidden bg-[#09090b] pt-20">
        {/* Architectural Backdrop Image + Luxury Dark Fallback */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45 transition-transform duration-1000 hover:scale-105"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 45%, rgba(200, 169, 126, 0.16), transparent 65%), url('/images/about-hero.jpg')`,
          }}
          role="img"
          aria-label="AuraLine Visionary Residential Architecture"
        />

        {/* Multi-layered Cinematic Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0.8)_100%)]" />

        {/* Subtle Architectural Frame */}
        <div className="pointer-events-none absolute inset-x-6 top-24 bottom-8 hidden border border-white/[0.08] md:block lg:inset-x-12" />

        {/* Center Hero Typography */}
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#E6CFAF]">
              About Us
            </span>
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
          </div>

          <h1 className="font-display text-3xl font-normal uppercase tracking-[0.22em] text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.9)] sm:text-4xl md:text-5xl">
            VISIONARY
            <br />
            <span className="mt-1 inline-block text-[#E6CFAF]">
              AURALINE DESIGN
            </span>
          </h1>

          <div className="my-5 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C8A97E]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C8A97E]" />
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C8A97E]" />
          </div>

          <p className="max-w-xl text-[11px] font-light uppercase leading-relaxed tracking-[0.18em] text-neutral-200 sm:text-xs">
            We are a multidisciplinary studio blending architectural precision
            with artistic vision to create emotional, inspiring spaces that
            endure across generations.
          </p>
        </div>
      </section>

      {/* 2. DEFINING THE FUTURE OF DESIGN (SPLIT EDITORIAL SECTION) */}
      <section className="relative mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Framed Architectural Image */}
          <div className="lg:col-span-6">
            <div className="group relative overflow-hidden border border-white/15 bg-[#0c0c0f] shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-all duration-500 hover:border-[#C8A97E]/60">
              <div
                className="aspect-[16/10] w-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{
                  backgroundImage: `radial-gradient(circle at 70% 30%, rgba(200, 169, 126, 0.2), transparent 65%), linear-gradient(150deg, #1b1814 0%, #09090b 100%), url('/images/about-design.jpg')`,
                }}
                role="img"
                aria-label="Modern Villa Streetscape & Architectural Planning"
              />

              {/* Subtle Top-Left Studio Tag */}
              <div className="pointer-events-none absolute top-3 left-3 border border-white/15 bg-black/70 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.24em] text-[#E6CFAF] backdrop-blur-md">
                Spatial &amp; Urban Craft
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#C8A97E]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A97E]">
                Philosophy
              </span>
            </div>

            <h2 className="font-display mt-2 text-2xl font-normal tracking-wide text-white sm:text-3xl">
              Defining the Future of Design
            </h2>

            <div className="mt-5 space-y-4 text-xs font-light leading-[1.85] text-neutral-300 sm:text-sm">
              <p>
                At Auraline, we believe that great architecture is the perfect
                intersection of structural precision and human emotion. As a
                multidisciplinary studio, we specialize in crafting immersive
                environments that serve as both functional masterpieces and
                personal sanctuaries.
              </p>
              <p>
                Our approach merges technical expertise with a cinematic eye for
                detail, ensuring every project we undertake is as efficient as
                it is inspiring. From the first sketch to the final construction,
                we are committed to building enduring spaces.
              </p>
            </div>

            {/* Subtle Action Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/expertise"
                className="border border-white/20 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-200 transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
              >
                Explore Expertise
              </Link>
              <Link
                href="/gallery"
                className="border border-[#C8A97E]/60 bg-[#C8A97E]/10 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#E6CFAF] transition hover:bg-[#C8A97E] hover:text-neutral-950"
              >
                View Gallery →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ENHANCED TESTIMONIALS SECTION */}
      <section className="relative border-t border-white/[0.08] bg-[#050507] px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mb-14 text-center">
            <span className="block text-[9px] font-medium uppercase tracking-[0.34em] text-[#C8A97E]">
              Client Perspectives
            </span>
            <h2 className="font-display mt-2 text-xs font-medium uppercase tracking-[0.42em] text-white sm:text-sm">
              TESTIMONIALS
            </h2>
          </div>

          {/* 3 Luxury Testimonial Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
            {testimonials.map((item) => (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between border border-white/10 bg-[#0b0b0e] p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C8A97E]/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.85)] sm:p-7"
              >
                {/* Top Subtle Gold Line */}
                <span className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#C8A97E] transition-all duration-500 group-hover:w-full" />

                <div>
                  <span
                    aria-hidden="true"
                    className="font-serif text-2xl leading-none text-[#C8A97E]/70"
                  >
                    “
                  </span>
                  <p className="mt-2 text-xs font-light leading-[1.8] text-neutral-300 transition-colors group-hover:text-white sm:text-[13px]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Client Meta */}
                <div className="mt-7 flex items-center gap-3.5 border-t border-white/[0.07] pt-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C8A97E]/45 bg-[#141210] text-[10px] font-medium tracking-[0.14em] text-[#E6CFAF]">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-xs font-semibold tracking-wide text-white">
                      {item.name}
                    </h3>
                    <p className="truncate text-[10px] font-light text-neutral-400">
                      {item.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </main>
  );
}