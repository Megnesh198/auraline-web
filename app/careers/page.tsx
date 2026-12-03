"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";
import WhatsAppButton from "../components/WhatsAppButton";

interface RoleItem {
  id: string;
  code: string;
  title: string;
  type: string;
  location: string;
  summary: string;
}

const openRoles: RoleItem[] = [
  {
    id: "role-1",
    code: "01",
    title: "ARCHITECTURAL DESIGNER",
    type: "Full-Time",
    location: "Balasore, Odisha",
    summary:
      "Lead residential villa, bungalow, and commercial elevation concepts from schematic layouts to working drawings with precision detailing.",
  },
  {
    id: "role-2",
    code: "02",
    title: "INTERIOR SPATIAL STYLIST",
    type: "Full-Time",
    location: "Balasore, Odisha",
    summary:
      "Curate bespoke material boards, lighting moods, millwork details, and refined interior environments tailored to client briefs.",
  },
  {
    id: "role-3",
    code: "03",
    title: "3D VISUALIZATION & RENDER ARTIST",
    type: "Full-Time / Studio",
    location: "Balasore, Odisha",
    summary:
      "Produce photorealistic architectural renders, natural light studies, and atmospheric walkthrough visuals for client presentations.",
  },
];

export default function CareersPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      <Navbar />

      {/* Subtle Ambient Gold Glow */}
      <div className="pointer-events-none absolute top-28 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[#C8A97E]/[0.05] blur-3xl" />

      <section className="relative mx-auto max-w-[1440px] px-6 pt-28 pb-24 md:px-12 md:pt-36 md:pb-32">
        {/* Centered Header */}
        <div className="mb-14 flex flex-col items-center text-center md:mb-16">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A97E]">
              Join The Practice
            </span>
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
          </div>

          <h1 className="font-display mt-3 text-2xl font-normal uppercase tracking-[0.3em] text-white sm:text-3xl md:text-[36px]">
            CAREERS AT AURALINE
          </h1>

          <p className="mt-3 max-w-2xl font-serif text-xs italic font-light leading-relaxed text-neutral-400 sm:text-sm">
            Collaborate with architects, planners, and spatial designers shaping{" "}
            <span className="border-b border-[#C8A97E]/70 pb-0.5 text-[#E6CFAF]">
              enduring architecture
            </span>
            .
          </p>
        </div>

        {/* Open Roles Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {openRoles.map((role) => (
            <article
              key={role.id}
              className="group relative flex flex-col justify-between border border-white/10 bg-[#08080b] p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C8A97E]/60 hover:shadow-[0_24px_60px_rgba(0,0,0,0.88)] sm:p-7"
            >
              <span className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#C8A97E] transition-all duration-500 group-hover:w-full" />

              <div>
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                  <span className="border border-[#C8A97E]/30 bg-[#C8A97E]/10 px-2 py-0.5 font-medium text-[#E6CFAF]">
                    {role.code}
                  </span>
                  <span>{role.type}</span>
                </div>

                <h2 className="font-display mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors group-hover:text-[#E6CFAF] sm:text-base">
                  {role.title}
                </h2>

                <p className="mt-1 text-[11px] font-light text-[#C8A97E]">
                  {role.location}
                </p>

                <p className="mt-4 text-xs font-light leading-[1.8] text-neutral-400 sm:text-[13px]">
                  {role.summary}
                </p>
              </div>

              <div className="mt-7 border-t border-white/[0.08] pt-4">
                <Link
                  href="/#contact-form"
                  className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-200 transition hover:text-[#E6CFAF]"
                >
                  <span>Apply With Portfolio</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Open Application Banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-white/10 bg-[#09090c] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C8A97E]">
              Open Applications
            </p>
            <h3 className="font-display mt-1.5 text-lg font-normal text-white sm:text-xl">
              Don&apos;t see your exact role? Share your portfolio with our
              studio.
            </h3>
          </div>

          <Link
            href="/#contact-form"
            className="border border-[#C8A97E] bg-[#C8A97E] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-950 transition hover:bg-[#E6CFAF]"
          >
            Send Portfolio →
          </Link>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </main>
  );
}