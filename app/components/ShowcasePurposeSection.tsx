"use client";

import { useState } from "react";

interface CategoryItem {
  id: string;
  eyebrow: string;
  title: string;
  tagline: string;
  image: string;
  ambientGlow: string;
  borderHover: string;
  accentHex: string;
  artType: "villa" | "religious" | "commercial" | "interior";
}

const categories: CategoryItem[] = [
  {
    id: "01",
    eyebrow: "RESIDENTIAL",
    title: "BUNGLOWS & VILLAS",
    tagline: "Private sanctuaries crafted with timeless proportions.",
    image: "/images/bunglows-villas.jpg",
    ambientGlow:
      "radial-gradient(circle at 75% 22%, rgba(214, 185, 140, 0.24), transparent 62%), linear-gradient(155deg, #191613 0%, #09090b 100%)",
    borderHover: "hover:border-[#D6B98C]/65",
    accentHex: "#D6B98C",
    artType: "villa",
  },
  {
    id: "02",
    eyebrow: "SACRED HERITAGE",
    title: "RELIGIOUS BUILDING",
    tagline: "Sacred spaces shaped by heritage and serene geometry.",
    image: "/images/religious-building.jpg",
    ambientGlow:
      "radial-gradient(circle at 75% 22%, rgba(206, 152, 72, 0.24), transparent 62%), linear-gradient(155deg, #1c150d 0%, #09090b 100%)",
    borderHover: "hover:border-[#CE9848]/65",
    accentHex: "#CE9848",
    artType: "religious",
  },
  {
    id: "03",
    eyebrow: "ENTERPRISE",
    title: "COMMERCIAL BUILDING",
    tagline: "High-impact facades and spaces built for enterprise.",
    image: "/images/commercial-building.jpg",
    ambientGlow:
      "radial-gradient(circle at 75% 22%, rgba(154, 184, 224, 0.2), transparent 62%), linear-gradient(155deg, #101620 0%, #09090b 100%)",
    borderHover: "hover:border-[#9AB8E0]/60",
    accentHex: "#9AB8E0",
    artType: "commercial",
  },
  {
    id: "04",
    eyebrow: "SPATIAL CRAFT",
    title: "INTERIOR DESIGN",
    tagline: "Curated textures, bespoke lighting, and quiet luxury.",
    image: "/images/interior-design.jpg",
    ambientGlow:
      "radial-gradient(circle at 75% 22%, rgba(200, 169, 126, 0.24), transparent 62%), linear-gradient(155deg, #171513 0%, #09090b 100%)",
    borderHover: "hover:border-[#C8A97E]/65",
    accentHex: "#C8A97E",
    artType: "interior",
  },
];

const purposePillars = [
  "collective",
  "architects",
  "designers",
  "engineers",
  "planners",
];

function ArchitecturalLineArt({ type }: { type: CategoryItem["artType"] }) {
  if (type === "villa") {
    return (
      <svg
        viewBox="0 0 220 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-24 w-44 opacity-25 transition-all duration-500 group-hover:scale-105 group-hover:opacity-45"
        aria-hidden="true"
      >
        <path
          d="M20 92H200M38 92V48L118 28V92M118 44H182V92M56 62H74V78H56V62ZM84 62H102V78H84V62ZM136 62H164V92"
          stroke="#E6CFAF"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  if (type === "religious") {
    return (
      <svg
        viewBox="0 0 220 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-24 w-44 opacity-25 transition-all duration-500 group-hover:scale-105 group-hover:opacity-45"
        aria-hidden="true"
      >
        <path
          d="M35 92H185M65 92V62C65 46 82 36 110 18C138 36 155 46 155 62V92M92 92V70C92 60 128 60 128 70V92M110 8V18"
          stroke="#E6CFAF"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  if (type === "commercial") {
    return (
      <svg
        viewBox="0 0 220 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-24 w-44 opacity-25 transition-all duration-500 group-hover:scale-105 group-hover:opacity-45"
        aria-hidden="true"
      >
        <path
          d="M35 92H185M72 92V16H148V92M90 32H130M90 48H130M90 64H130M90 80H130"
          stroke="#E6CFAF"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 220 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-24 w-44 opacity-25 transition-all duration-500 group-hover:scale-105 group-hover:opacity-45"
      aria-hidden="true"
    >
      <path
        d="M25 92L75 58H145L195 92M75 58V22H145V58M95 92V74H125V92"
        stroke="#E6CFAF"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export default function ShowcasePurposeSection() {
  const [activePillar, setActivePillar] = useState<string | null>(null);

  return (
    <section
      id="gallery"
      className="relative w-full bg-neutral-950 pt-14 pb-24 text-white md:pt-20 md:pb-32"
    >
      {/* Top Luxury Hairline & Ambient Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A97E]/45 to-transparent" />
      <div className="pointer-events-none absolute top-28 left-1/2 h-80 w-[75%] -translate-x-1/2 rounded-full bg-[#C8A97E]/[0.045] blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#C8A97E]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C8A97E]">
                Architectural Disciplines
              </p>
            </div>
            <h2 className="font-display mt-2 text-2xl font-normal tracking-[0.04em] text-white sm:text-3xl">
              Spaces Designed with Intention
            </h2>
          </div>

          <p className="max-w-md text-xs font-light leading-relaxed tracking-wide text-neutral-400">
            Curated architectural and interior design practices tailored for
            timeless elegance, structural integrity, and spatial clarity.
          </p>
        </div>

        {/* 4-Card Luxury Architectural Showcase Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map((item) => (
            <article
              key={item.id}
              className={`group relative flex flex-col overflow-hidden border border-white/10 bg-[#0b0b0d] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_65px_rgba(0,0,0,0.92)] ${item.borderHover}`}
            >
              {/* Subtle Corner Hairline Accents */}
              <span className="pointer-events-none absolute top-0 left-0 z-20 h-3.5 w-3.5 border-t border-l border-[#C8A97E]/0 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#C8A97E]" />
              <span className="pointer-events-none absolute right-0 bottom-0 z-20 h-3.5 w-3.5 border-r border-b border-[#C8A97E]/0 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#C8A97E]" />

              {/* Visual Canvas */}
              <div
                className="relative flex h-60 w-full flex-col justify-between overflow-hidden border-b border-white/[0.07]"
                style={{ background: item.ambientGlow }}
              >
                {/* Architectural Grid */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-35"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                {/* User Background Photo Layer */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-85 transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url('${item.image}')` }}
                  role="img"
                  aria-label={item.title}
                />

                {/* Hover Warm Spotlight */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(230,207,175,0.2),transparent_72%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Bottom Gradient Mask */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-black/30 to-black/35" />

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between p-4">
                  <span className="border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-medium tracking-[0.25em] text-[#E6CFAF] backdrop-blur-md">
                    {item.id}
                  </span>
                  <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-neutral-300/80 transition-colors duration-300 group-hover:text-[#E6CFAF]">
                    {item.eyebrow}
                  </span>
                </div>

                {/* Center Subtle Architectural Line Art */}
                <div className="pointer-events-none relative z-10 flex items-center justify-center">
                  <ArchitecturalLineArt type={item.artType} />
                </div>

                {/* Bottom Monogram Pill */}
                <div className="relative z-10 px-4 pb-4">
                  <div className="inline-flex items-center gap-2.5 border border-white/15 bg-black/60 px-3 py-1.5 backdrop-blur-md transition-all duration-300 group-hover:border-[#C8A97E]/55 group-hover:bg-black/75">
                    <svg
                      width="34"
                      height="18"
                      viewBox="0 0 260 130"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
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
                    <span className="text-[10px] font-light uppercase tracking-[0.22em] text-neutral-200">
                      AuraLine
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Text Content */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 group-hover:text-[#E6CFAF]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs font-light leading-relaxed text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
                    {item.tagline}
                  </p>
                </div>

                {/* Animated Accent Bar */}
                <div className="mt-6 flex items-center gap-2">
                  <span className="h-[1.5px] w-8 bg-white/20 transition-all duration-500 group-hover:w-16 group-hover:bg-[#C8A97E]" />
                  <span className="h-1 w-1 rounded-full bg-[#C8A97E]/0 transition-all duration-300 group-hover:bg-[#C8A97E]" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* OUR PURPOSE Editorial Statement Block */}
        <div
          id="vision"
          className="mt-24 grid grid-cols-1 items-start gap-8 border-t border-white/[0.08] pt-16 md:mt-28 md:grid-cols-12 md:gap-12 md:pt-20"
        >
          {/* Left Column */}
          <div className="md:col-span-3">
            <div className="flex flex-col">
              <span className="font-display text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8A97E]">
                Our
              </span>
              <span className="font-display mt-1 text-base font-medium uppercase tracking-[0.26em] text-white">
                Purpose
              </span>
              <div className="mt-4 flex items-center gap-2">
                <span className="h-[2px] w-10 bg-[#C8A97E]" />
                <span className="h-1.5 w-1.5 rotate-45 border border-[#C8A97E]" />
              </div>
            </div>
          </div>

          {/* Right Statement Column */}
          <div className="md:col-span-9">
            <p className="font-display max-w-4xl text-xl font-normal leading-[1.68] tracking-[-0.01em] text-neutral-300 sm:text-2xl md:text-[30px]">
              We are a{" "}
              {purposePillars.map((word, idx) => {
                const isActive = activePillar === word;
                return (
                  <span key={word}>
                    <button
                      type="button"
                      onMouseEnter={() => setActivePillar(word)}
                      onMouseLeave={() => setActivePillar(null)}
                      className={`inline border-b pb-0.5 transition-all duration-300 ${
                        isActive
                          ? "border-[#C8A97E] text-[#E6CFAF]"
                          : "border-white/50 text-white hover:border-[#C8A97E] hover:text-[#E6CFAF]"
                      }`}
                    >
                      {word}
                    </button>
                    {idx < purposePillars.length - 1 ? ", " : ", and "}
                  </span>
                );
              })}
              working{" "}
              <span className="border-b border-white/50 pb-0.5 text-white">
                together
              </span>{" "}
              to build a better{" "}
              <span className="border-b border-[#C8A97E] pb-0.5 font-medium text-[#E6CFAF]">
                future.
              </span>
            </p>

            {/* Studio Pillars */}
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-[11px] font-normal uppercase tracking-[0.22em] text-neutral-400">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8A97E]" />
                Architectural Precision
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8A97E]" />
                Bespoke Materiality
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8A97E]" />
                End-to-End Consultancy
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Divider */}
        <div className="mt-16 h-[1px] w-full bg-gradient-to-r from-transparent via-[#C8A97E]/35 to-transparent" />
      </div>
    </section>
  );
}