"use client";

import { useState, FormEvent } from "react";
import SiteFooter from "./SiteFooter";

const interestOptions = [
  "Bunglows & Villas",
  "Religious Building",
  "Commercial Building",
  "Interior Design",
  "Architectural Consultancy",
];

export default function ContactStudioFooter() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    interestedIn: "",
    vision: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  const handleCopy = (value: string, field: "email" | "phone") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div id="contact" className="w-full bg-neutral-950 text-white">
      {/* 1. CONNECT WITH US SECTION */}
      <section className="relative mx-auto max-w-[1440px] px-6 pt-16 pb-20 md:px-12 md:pt-24 md:pb-24">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C8A97E]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A97E]">
              Connect With Us
            </span>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-300">
              Available for New Projects — 2027
            </span>
          </div>
        </div>

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between space-y-10 lg:col-span-5">
            <div>
              <h2 className="font-display text-3xl font-normal leading-[1.18] tracking-tight text-white sm:text-4xl md:text-[44px]">
                Transforming visions
                <br />
                into{" "}
                <span className="font-serif italic font-light text-[#E6CFAF]">
                  spatial reality.
                </span>
              </h2>

              <p className="mt-4 max-w-md text-xs font-light leading-relaxed text-neutral-400 sm:text-sm">
                Share your site details, architectural goals, or interior vision
                with our consultancy team for a tailored discussion.
              </p>

              <div className="mt-8 space-y-1 border-l border-[#C8A97E]/45 pl-4 text-xs font-light leading-relaxed text-neutral-400 sm:text-sm">
                <p className="font-normal text-neutral-200">
                  Sahadevkhunta, Mallik Colony
                </p>
                <p>Balasore, Odisha 756001</p>
                <p>India</p>
              </div>

              <div className="mt-7 space-y-2.5 text-xs font-light sm:text-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="mailto:auralinedesignconsultants@gmail.com"
                    className="text-neutral-200 transition-colors hover:text-[#E6CFAF]"
                  >
                    auralinedesignconsultants@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        "auralinedesignconsultants@gmail.com",
                        "email"
                      )
                    }
                    className="border border-white/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-neutral-400 transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
                  >
                    {copiedField === "email" ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="tel:+919938202861"
                    className="text-neutral-200 transition-colors hover:text-[#E6CFAF]"
                  >
                    +91 9938202861
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("+91 9938202861", "phone")}
                    className="border border-white/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-neutral-400 transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
                  >
                    {copiedField === "phone" ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 border-t border-white/[0.08] pt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-400 transition-colors hover:text-[#E6CFAF]"
              >
                Instagram
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-400 transition-colors hover:text-[#E6CFAF]"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div id="contact-form" className="scroll-mt-28 lg:col-span-7">
            <div className="border border-white/10 bg-[#0b0b0e] p-6 sm:p-8 md:p-10">
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4">
                <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C8A97E]">
                  Project Inquiry Brief
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  Response within 24h
                </span>
              </div>

              {submitted ? (
                <div className="flex min-h-[300px] flex-col items-start justify-center py-4">
                  <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A97E]">
                    Inquiry Received
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-normal text-white">
                    Thank you, {formData.fullName}.
                  </h3>
                  <p className="mt-3 max-w-md text-xs font-light leading-relaxed text-neutral-300 sm:text-sm">
                    We have logged your inquiry{" "}
                    {formData.interestedIn
                      ? `regarding ${formData.interestedIn}`
                      : ""}
                    . Our studio team will connect with you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        mobile: "",
                        interestedIn: "",
                        vision: "",
                      });
                    }}
                    className="mt-7 border border-white/20 px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-white transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full border-b border-white/15 bg-transparent py-3 text-xs font-light text-white placeholder-neutral-500 transition-colors focus:border-[#C8A97E] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full border-b border-white/15 bg-transparent py-3 text-xs font-light text-white placeholder-neutral-500 transition-colors focus:border-[#C8A97E] focus:outline-none sm:text-sm"
                    />
                    <input
                      type="tel"
                      placeholder="Mobile Number"
                      value={formData.mobile}
                      onChange={(e) =>
                        setFormData({ ...formData, mobile: e.target.value })
                      }
                      className="w-full border-b border-white/15 bg-transparent py-3 text-xs font-light text-white placeholder-neutral-500 transition-colors focus:border-[#C8A97E] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <select
                      value={formData.interestedIn}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          interestedIn: e.target.value,
                        })
                      }
                      aria-label="Interested In"
                      className="w-full border-b border-white/15 bg-[#0b0b0e] py-3 text-xs font-light text-neutral-300 transition-colors focus:border-[#C8A97E] focus:outline-none sm:text-sm"
                    >
                      <option
                        value=""
                        className="bg-neutral-950 text-neutral-500"
                      >
                        Interested in...
                      </option>
                      {interestOptions.map((opt) => (
                        <option
                          key={opt}
                          value={opt}
                          className="bg-neutral-950 text-white"
                        >
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe your vision..."
                      value={formData.vision}
                      onChange={(e) =>
                        setFormData({ ...formData, vision: e.target.value })
                      }
                      className="w-full resize-none border-b border-white/15 bg-transparent py-3 text-xs font-light text-white placeholder-neutral-500 transition-colors focus:border-[#C8A97E] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-between border border-white/20 bg-neutral-950 px-6 py-4 text-left transition-all duration-300 hover:border-[#C8A97E] hover:bg-white hover:text-neutral-950"
                    >
                      <span className="text-[11px] font-medium uppercase tracking-[0.26em]">
                        Submit Inquiry
                      </span>
                      <span className="text-sm text-[#C8A97E] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-neutral-950">
                        →
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR STUDIO & CLEAN MAP SECTION */}
      <section className="relative mx-auto max-w-[1440px] px-6 pt-4 pb-24 md:px-12 md:pb-28">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C8A97E]">
              Visit Us
            </p>
            <h3 className="font-display mt-1 text-xl font-normal text-white sm:text-2xl">
              Our Studio —{" "}
              <span className="font-serif italic font-light text-neutral-300">
                AuraLine Design Consultancy
              </span>
            </h3>
          </div>

          <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8A97E]" />
            <span>Mon–Sat • 09:30 AM – 06:30 PM</span>
          </div>
        </div>

        <div className="h-[340px] w-full overflow-hidden border border-white/15 bg-[#111114] sm:h-[400px]">
          <iframe
            title="AuraLine Design Consultancy Location Map"
            src="https://www.google.com/maps?q=Sahadevkhunta,+Mallik+Colony,+Balasore,+Odisha+756001&output=embed"
            className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] brightness-90"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 border border-white/10 bg-[#0b0b0e] px-5 py-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold tracking-wide text-white sm:text-sm">
                AuraLine Design Consultants
              </p>
              <span className="text-[11px] font-medium text-[#E6CFAF]">
                4.9 ★ Studio Rating
              </span>
            </div>
            <p className="text-xs font-light text-neutral-400">
              Sahadevkhunta, Mallik Colony, Balasore, Odisha 756001, India •
              21.4934° N, 86.9135° E
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://maps.google.com/?q=Sahadevkhunta,+Mallik+Colony,+Balasore,+Odisha+756001"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/15 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-200 transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
            >
              Open in Maps
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Sahadevkhunta,+Mallik+Colony,+Balasore,+Odisha+756001"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#C8A97E] bg-[#C8A97E] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-950 transition hover:bg-[#E6CFAF]"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* 3. SHARED FOOTER WITH GSvedaTech LINK & 2027 */}
      <SiteFooter />
    </div>
  );
}