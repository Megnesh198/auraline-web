"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Gallery", href: "/gallery" },
  { name: "Expertise", href: "/expertise" },
  { name: "About", href: "/about" },
  { name: "Our Vision", href: "/vision" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${
        scrolled || pathname !== "/"
          ? "border-b border-white/10 bg-neutral-950/90 py-3.5 backdrop-blur-xl"
          : "bg-gradient-to-b from-black/85 via-black/40 to-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12"
      >
        {/* Left Brand Logo + Wordmark -> Home Page */}
        <Link
          href="/"
          onClick={handleLogoClick}
          aria-label="AuraLine Home"
          className="group flex items-center gap-3.5"
        >
          <svg
            width="36"
            height="20"
            viewBox="0 0 260 130"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="opacity-95 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100"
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
            <span className="font-display text-lg font-medium tracking-[0.06em] text-white transition-colors group-hover:text-[#E6CFAF] md:text-xl">
              AuraLine
            </span>
            <span className="text-[10px] font-light uppercase tracking-[0.2em] text-[#C8A97E]">
              Design Consultants
            </span>
          </div>
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <ul className="hidden items-center gap-9 md:flex lg:gap-11">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative py-1 text-xs font-normal uppercase tracking-[0.16em] transition-colors duration-300 ${
                    isActive
                      ? "text-[#E6CFAF]"
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-[#C8A97E] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Contact Button -> Scrolls to Contact Form */}
        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/#contact-form"
            className="border border-white/25 bg-white/5 px-5 py-2 text-xs font-normal uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-[#C8A97E] hover:bg-[#C8A97E] hover:text-neutral-950"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="flex flex-col gap-1.5 p-2 text-white md:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-white transition-transform duration-300 ${
              mobileOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-opacity duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-transform duration-300 ${
              mobileOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-neutral-950/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block text-sm uppercase tracking-[0.15em] ${
                      isActive
                        ? "text-[#E6CFAF]"
                        : "text-neutral-200 hover:text-[#C8A97E]"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-white/10 pt-3">
              <Link
                href="/#contact-form"
                onClick={() => setMobileOpen(false)}
                className="inline-block border border-[#C8A97E] px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#C8A97E]"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}