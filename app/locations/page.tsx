"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";
import WhatsAppButton from "../components/WhatsAppButton";

export default function LocationsPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      <Navbar />

      <div className="pointer-events-none absolute top-28 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[#C8A97E]/[0.05] blur-3xl" />

      <section className="relative mx-auto max-w-[1440px] px-6 pt-28 pb-24 md:px-12 md:pt-36 md:pb-32">
        {/* Centered Header */}
        <div className="mb-14 flex flex-col items-center text-center md:mb-16">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A97E]">
              Studio &amp; Presence
            </span>
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
          </div>

          <h1 className="font-display mt-3 text-2xl font-normal uppercase tracking-[0.3em] text-white sm:text-3xl md:text-[36px]">
            OUR LOCATIONS
          </h1>

          <p className="mt-3 text-xs font-light tracking-wide text-neutral-400 sm:text-sm">
            Visit AuraLine Design Consultancy in Balasore, Odisha for
            architectural and interior consultations.
          </p>
        </div>

        {/* Studio Details + Clean Map Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Studio Info Card */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#08080b] p-6 sm:p-8 lg:col-span-4">
            <div className="space-y-6">
              <div>
                <span className="border border-[#C8A97E]/35 bg-[#C8A97E]/10 px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.24em] text-[#E6CFAF]">
                  Primary Studio
                </span>
                <h2 className="font-display mt-3 text-lg font-normal text-white sm:text-xl">
                  AuraLine Design Consultants
                </h2>
                <p className="mt-2 text-xs font-light leading-relaxed text-neutral-400 sm:text-sm">
                  Sahadevkhunta, Mallik Colony
                  <br />
                  Balasore, Odisha 756001, India
                </p>
              </div>

              <div className="border-t border-white/[0.08] pt-5 space-y-2 text-xs font-light text-neutral-300">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C8A97E]">
                  Studio Hours
                </p>
                <p>Monday – Saturday: 09:30 AM – 06:30 PM</p>
                <p className="text-neutral-500">Sunday: By Appointment</p>
              </div>

              <div className="border-t border-white/[0.08] pt-5 space-y-1.5 text-xs font-light text-neutral-300">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C8A97E]">
                  Direct Desk
                </p>
                <a
                  href="mailto:auralinedesignconsultants@gmail.com"
                  className="block transition hover:text-[#E6CFAF]"
                >
                  auralinedesignconsultants@gmail.com
                </a>
                <a
                  href="tel:+919938202861"
                  className="block transition hover:text-[#E6CFAF]"
                >
                  +91 9938202861
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
              <a
                href="https://maps.google.com/?q=Sahadevkhunta,+Mallik+Colony,+Balasore,+Odisha+756001"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-200 transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
              >
                Open in Maps
              </a>
              <Link
                href="/#contact-form"
                className="border border-[#C8A97E] bg-[#C8A97E] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-950 transition hover:bg-[#E6CFAF]"
              >
                Book Visit →
              </Link>
            </div>
          </div>

          {/* Right Unobstructed Map */}
          <div className="lg:col-span-8">
            <div className="h-[360px] w-full overflow-hidden border border-white/15 bg-[#111114] sm:h-[440px]">
              <iframe
                title="AuraLine Studio Balasore Map"
                src="https://www.google.com/maps?q=Sahadevkhunta,+Mallik+Colony,+Balasore,+Odisha+756001&output=embed"
                className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] brightness-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-[#08080b] px-5 py-3.5 text-xs font-light text-neutral-400">
              <span>Coordinates: 21.4934° N, 86.9135° E</span>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Sahadevkhunta,+Mallik+Colony,+Balasore,+Odisha+756001"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E6CFAF] hover:underline"
              >
                Get Directions →
              </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </main>
  );
}