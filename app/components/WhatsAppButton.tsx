"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "919938202861";

const quickTopics = [
  {
    label: "Bunglow & Villa Design",
    message:
      "Hello AuraLine Design Consultants, I would like to discuss a Bunglow / Villa architectural project.",
  },
  {
    label: "Interior Consultancy",
    message:
      "Hello AuraLine Design Consultants, I am looking for bespoke Interior Design consultancy.",
  },
  {
    label: "Commercial / General Inquiry",
    message:
      "Hello AuraLine Design Consultants, I would like to connect regarding a new project.",
  },
];

export default function WhatsAppButton() {
  const [openMenu, setOpenMenu] = useState(false);

  const openWhatsAppWithText = (msg: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      msg,
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed right-5 bottom-20 z-40 flex flex-col items-end gap-3 sm:right-7 sm:bottom-24">
      {/* Reactive Quick-Topic Popover Card */}
      {openMenu && (
        <div className="w-72 border border-[#C8A97E]/45 bg-[#0a0a0d]/95 p-4 text-white shadow-[0_24px_60px_rgba(0,0,0,0.92)] backdrop-blur-xl transition-all duration-300">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E6CFAF]">
                AuraLine Desk
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpenMenu(false)}
              aria-label="Close WhatsApp Quick Menu"
              className="text-xs text-neutral-400 transition hover:text-white"
            >
              ✕
            </button>
          </div>

          <p className="mt-2.5 text-[11px] font-light leading-relaxed text-neutral-300">
            Select a topic to start an instant chat on WhatsApp:
          </p>

          <div className="mt-3 space-y-2">
            {quickTopics.map((topic) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => openWhatsAppWithText(topic.message)}
                className="group flex w-full items-center justify-between border border-white/10 bg-[#101015] px-3 py-2 text-left text-[11px] font-light text-neutral-200 transition-all duration-200 hover:border-[#C8A97E] hover:bg-[#C8A97E]/15 hover:text-[#E6CFAF]"
              >
                <span>{topic.label}</span>
                <span className="text-xs text-[#C8A97E] transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              openWhatsAppWithText(
                "Hello AuraLine Design Consultants, I would like to connect with your studio.",
              )
            }
            className="mt-3 flex w-full items-center justify-center gap-2 bg-[#25D366] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-950 transition hover:bg-[#2ee673]"
          >
            <span>Open Direct WhatsApp</span>
          </button>
        </div>
      )}

      {/* Reactive Floating WhatsApp Button Row */}
      <div className="group flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setOpenMenu((prev) => !prev)}
          className="pointer-events-auto hidden -translate-x-1 items-center gap-2 border border-[#C8A97E]/40 bg-[#0b0b0e]/95 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6CFAF] opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex"
        >
          <span>AuraLine Studio</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </button>

        <button
          type="button"
          onClick={() => setOpenMenu((prev) => !prev)}
          aria-label="Chat on WhatsApp"
          className="relative flex h-13 w-13 items-center justify-center rounded-full border border-[#C8A97E]/55 bg-[#25D366] text-white shadow-[0_12px_32px_rgba(37,211,102,0.38)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-[0_16px_40px_rgba(200,169,126,0.45)] active:scale-95 sm:h-14 sm:w-14"
        >
          {/* Reactive Outer Gold Ring on Hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full border border-[#C8A97E]/0 transition-all duration-300 group-hover:border-[#C8A97E]/75"
          />

          {/* Live Status Dot */}
          <span
            aria-hidden="true"
            className="absolute top-0.5 right-0.5 flex h-3 w-3 items-center justify-center"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-200 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-neutral-950 bg-emerald-300" />
          </span>

          {/* WhatsApp Icon */}
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:rotate-6"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.763.461 3.484 1.336 5.004L2 22l5.164-1.355A9.927 9.927 0 0 0 12.031 22c5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.242.68-1.406 1.305-1.93 1.383-.492.078-1.117.109-1.805-.109-.414-.133-.945-.313-1.625-.609-2.859-1.234-4.727-4.125-4.867-4.32-.141-.195-1.164-1.547-1.164-2.953 0-1.406.734-2.094.992-2.383.258-.289.563-.359.75-.359.188 0 .375.008.539.016.172.008.406-.063.633.484.242.578.828 2.016.906 2.164.078.148.125.32.031.516-.094.195-.141.32-.281.492-.141.172-.297.383-.422.516-.141.148-.289.313-.125.609.164.297.734 1.211 1.578 1.961 1.086.969 2 1.273 2.297 1.414.297.141.469.117.641-.07.172-.188.742-.867.938-1.164.195-.297.391-.25.656-.148.266.102 1.688.797 1.977.938.289.141.484.211.555.328.07.117.07.68-.172 1.359z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
