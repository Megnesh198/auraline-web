"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";
import WhatsAppButton from "../components/WhatsAppButton";

interface ExpertiseItem {
  number: string;
  id: string;
  categoryTag: string;
  title: string;
  description: string;
  approach: string;
  galleryHref: string;
  deliverables: string[];
}

const expertiseList: ExpertiseItem[] = [
  {
    number: "01",
    id: "residential",
    categoryTag: "Private Sanctuaries",
    title: "RESIDENTIAL ARCHITECTURE",
    description:
      "Our residential designs redefine luxury through spatial innovation and minimalist harmony. We engineer signature villas, bespoke bungalows, and luxury estates that blend local context with modern functional engineering. Every home is meticulously detailed to balance light, natural ventilation, and sustainable materials, delivering timeless sanctuaries optimized for modern multi-generational living.",
    approach:
      "Site-responsive massing, climate-conscious orientation, and seamless indoor-outdoor spatial flow.",
    galleryHref: "/gallery?category=BUNGLOWS+%26+VILLAS",
    deliverables: [
      "Signature Villas & Bespoke Bungalows",
      "Daylight, Ventilation & Vastu-Aligned Zoning",
      "Facade Elevations & Structural Coordination",
    ],
  },
  {
    number: "02",
    id: "commercial",
    categoryTag: "Enterprise & Civic",
    title: "COMMERCIAL MASTERPLANNING",
    description:
      "Auraline shapes commercial landscapes by introducing strategic workspaces, institutional layouts, and retail environments designed to elevate corporate performance. Our masterplanning aligns functional density with architectural elegance, ensuring complex structures maintain clean circulation profiles, energy optimization metrics, and adaptive interior modularity.",
    approach:
      "High-clarity circulation, bold architectural identity, and adaptable spatial planning for long-term value.",
    galleryHref: "/gallery?category=COMMERCIAL+BUILDING",
    deliverables: [
      "Commercial Towers, Retail & Institutional Planning",
      "Signature Facade Systems & Site Masterplans",
      "Wayfinding, Zoning & Space Optimization",
    ],
  },
  {
    number: "03",
    id: "interior",
    categoryTag: "Spatial Curation",
    title: "INTERIOR ARCHITECTURE & CONSULTANCY",
    description:
      "Interior curation at Auraline is handled as a natural continuation of spatial geometry. From artisanal raw material selections to bespoke custom furniture alignment, we approach micro-environments with extreme detail control. Our consultancy translates abstract design values into physical surfaces, lighting dynamics, and clean acoustics.",
    approach:
      "Tactile material storytelling, layered architectural lighting, and custom joinery detailing.",
    galleryHref: "/gallery?category=INTERIOR+DESIGN",
    deliverables: [
      "Bespoke Residential & Commercial Interiors",
      "Material Palettes, Stone & Custom Millwork",
      "Architectural Lighting & Spatial Styling",
    ],
  },
  {
    number: "04",
    id: "landscape",
    categoryTag: "Living Environs",
    title: "LANDSCAPE",
    description:
      "True luxury lies in the seamless harmony between a structure and its surroundings. Our landscape architecture philosophy focuses on creating breathing room for bold design, transforming outdoor spaces into living canvases. By pairing structured hardscaping with fluid, organic plant palettes, we design immersive green environments that frame facades beautifully, celebrate changing seasons, and establish an immediate sense of grand arrival.",
    approach:
      "Harmonizing built form with nature through structured hardscaping, greenery, and calm arrival sequences.",
    galleryHref: "/gallery",
    deliverables: [
      "Grand Arrival Courts & Hardscape Paving",
      "Native Planting, Courtyards & Green Buffers",
      "Outdoor Seating, Water Features & Night Lighting",
    ],
  },
];

export default function ExpertisePage() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="relative min-h-screen w-full bg-black text-white">
      <Navbar />

      {/* Subtle Top Luxury Gold Hairline & Ambient Glow */}
      <div className="pointer-events-none absolute top-20 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C8A97E]/40 to-transparent" />
      <div className="pointer-events-none absolute top-32 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[#C8A97E]/[0.04] blur-3xl" />

      <section className="relative mx-auto max-w-[1440px] px-6 pt-28 pb-24 md:px-12 md:pt-36 md:pb-32">
        {/* Centered Editorial Header Block */}
        <div className="mb-14 flex flex-col items-center text-center md:mb-16">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A97E]">
              Capabilities &amp; Practice
            </span>
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
          </div>

          <h1 className="font-display text-2xl font-normal uppercase tracking-[0.26em] text-white sm:text-3xl md:text-[36px]">
            OUR EXPERTISE
          </h1>

          <p className="mt-3 font-serif text-xs italic font-light tracking-wide text-neutral-400 sm:text-sm">
            Crafting spaces that define{" "}
            <span className="border-b border-[#C8A97E]/80 pb-0.5 text-[#E6CFAF]">
              modern living
            </span>
            .
          </p>
        </div>

        {/* Enhanced Expertise Rows */}
        <div className="border-t border-white/[0.12]">
          {expertiseList.map((item) => {
            const isOpen = Boolean(expandedIds[item.id]);

            return (
              <div
                key={item.id}
                className="group relative border-b border-white/[0.12] py-8 transition-all duration-300 hover:border-[#C8A97E]/45 hover:bg-white/[0.015] md:py-10"
              >
                {/* Left Gold Accent Bar on Hover / Active */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 bottom-0 left-0 w-[2px] bg-[#C8A97E] transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* Row Header: Number + Tag + Title + Expandable Chevron */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-1 text-left sm:px-3"
                >
                  <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                    <span className="border border-white/15 bg-[#0c0c0f] px-2.5 py-1 text-[10px] font-medium tracking-[0.24em] text-[#E6CFAF] transition-colors group-hover:border-[#C8A97E]/60">
                      {item.number}
                    </span>

                    <h2 className="font-display text-sm font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 group-hover:text-[#E6CFAF] sm:text-base md:text-[17px]">
                      {item.title}
                    </h2>

                    <span className="hidden border border-white/10 px-2.5 py-0.5 text-[9px] font-normal uppercase tracking-[0.22em] text-neutral-400 sm:inline-block">
                      {item.categoryTag}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center border border-white/10 bg-[#0b0b0e] text-neutral-300 transition-all duration-300 group-hover:border-[#C8A97E]/60 group-hover:text-[#E6CFAF] ${
                      isOpen ? "rotate-180 border-[#C8A97E] text-[#E6CFAF]" : ""
                    }`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.5 6L8 10.5L12.5 6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                {/* Description + Right Action Buttons */}
                <div className="mt-5 flex flex-col justify-between gap-6 px-1 sm:px-3 lg:flex-row lg:items-end lg:gap-10">
                  <p className="max-w-5xl text-xs font-light leading-[1.8] text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300 sm:text-[13px]">
                    {item.description}
                  </p>

                  <div className="flex shrink-0 items-center gap-3 self-start lg:self-end">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className="border border-white/10 bg-[#0b0b0e] px-3.5 py-2 text-[10px] font-normal uppercase tracking-[0.2em] text-neutral-400 transition-all duration-300 hover:border-white/30 hover:text-white"
                    >
                      {isOpen ? "Less Detail" : "Scope"}
                    </button>

                    <Link
                      href={item.galleryHref}
                      className="inline-flex items-center gap-2.5 border border-white/25 bg-[#0c0c0f] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-100 transition-all duration-300 hover:border-[#C8A97E] hover:bg-[#C8A97E] hover:text-neutral-950"
                    >
                      <span>View Projects</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                {/* Expandable Consultancy Deliverables & Approach Drawer */}
                {isOpen && (
                  <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/[0.08] px-1 pt-6 sm:px-3 md:grid-cols-12">
                    <div className="md:col-span-5">
                      <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C8A97E]">
                        Design Philosophy
                      </p>
                      <p className="mt-2.5 text-xs font-light leading-relaxed text-neutral-300">
                        {item.approach}
                      </p>
                    </div>

                    <div className="md:col-span-7">
                      <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C8A97E]">
                        Key Deliverables
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2.5">
                        {item.deliverables.map((point) => (
                          <span
                            key={point}
                            className="inline-flex items-center gap-2 border border-white/10 bg-[#0b0b0e] px-3.5 py-1.5 text-[11px] font-light text-neutral-200"
                          >
                            <span className="h-1.5 w-1.5 rotate-45 bg-[#C8A97E]" />
                            <span>{point}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Architectural Consultation Banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-white/10 bg-[#09090c] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C8A97E]">
              Start a Conversation
            </p>
            <h3 className="font-display mt-1.5 text-lg font-normal tracking-wide text-white sm:text-xl">
              Planning a residential, commercial, or interior project?
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/gallery"
              className="border border-white/20 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-200 transition hover:border-white hover:text-white"
            >
              Explore Gallery
            </Link>
            <Link
              href="/#contact-form"
              className="border border-[#C8A97E] bg-[#C8A97E] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-950 transition hover:bg-[#E6CFAF]"
            >
              Book Consultation →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </main>
  );
}