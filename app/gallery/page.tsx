"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";
import WhatsAppButton from "../components/WhatsAppButton";

export type CategoryFilter =
  | "ALL"
  | "BUNGLOWS & VILLAS"
  | "INTERIOR DESIGN"
  | "COMMERCIAL BUILDING"
  | "RELIGIOUS BUILDING";

export interface GalleryPhotoItem {
  id: string;
  category: Exclude<CategoryFilter, "ALL">;
  src: string;
  alt: string;
  placeholderHeightClass?: string;
  placeholderTone?: string;
}

const FILTER_CATEGORIES: CategoryFilter[] = [
  "ALL",
  "BUNGLOWS & VILLAS",
  "INTERIOR DESIGN",
  "COMMERCIAL BUILDING",
  "RELIGIOUS BUILDING",
];

/**
 * Add as many photos as you want here!
 * Place your image inside public/images/gallery/ and add an item below.
 * Photos render at their natural aspect ratio (h-auto w-full) with zero cropping.
 */
export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "photo-1",
    category: "BUNGLOWS & VILLAS",
    src: "/images/gallery/villa-1.jpg",
    alt: "Bunglows & Villas Elevation",
    placeholderHeightClass: "h-56 sm:h-60",
    placeholderTone: "from-stone-800 via-[#1d1915] to-neutral-950",
  },
  {
    id: "photo-2",
    category: "INTERIOR DESIGN",
    src: "/images/gallery/interior-1.jpg",
    alt: "Bespoke Retail & Timber Ceiling Interior",
    placeholderHeightClass: "h-60 sm:h-64",
    placeholderTone: "from-amber-950/65 via-[#1e1710] to-neutral-950",
  },
  {
    id: "photo-3",
    category: "RELIGIOUS BUILDING",
    src: "/images/gallery/religious-1.jpg",
    alt: "Sacred Stone Temple Architecture",
    placeholderHeightClass: "h-[460px] sm:h-[520px]",
    placeholderTone: "from-[#2d2012] via-[#19140e] to-neutral-950",
  },
  {
    id: "photo-4",
    category: "INTERIOR DESIGN",
    src: "/images/gallery/interior-2.jpg",
    alt: "Architectural Lounge & Lobby Interior",
    placeholderHeightClass: "h-48 sm:h-52",
    placeholderTone: "from-stone-800 via-[#1a1714] to-neutral-950",
  },
  {
    id: "photo-5",
    category: "BUNGLOWS & VILLAS",
    src: "/images/gallery/villa-2.jpg",
    alt: "Twilight Multi-Storey Residence",
    placeholderHeightClass: "h-56 sm:h-60",
    placeholderTone: "from-slate-900 via-[#131824] to-neutral-950",
  },
  {
    id: "photo-6",
    category: "RELIGIOUS BUILDING",
    src: "/images/gallery/religious-2.jpg",
    alt: "Heritage Dome & Arch Sanctuary",
    placeholderHeightClass: "h-60 sm:h-64",
    placeholderTone: "from-[#261d14] via-[#171410] to-neutral-950",
  },
  {
    id: "photo-7",
    category: "COMMERCIAL BUILDING",
    src: "/images/gallery/commercial-1.jpg",
    alt: "Modern Commercial Facade Architecture",
    placeholderHeightClass: "h-[340px] sm:h-[376px]",
    placeholderTone: "from-[#141e2e] via-[#0e141d] to-neutral-950",
  },
  {
    id: "photo-8",
    category: "BUNGLOWS & VILLAS",
    src: "/images/gallery/villa-3.jpg",
    alt: "Minimalist Terrace Villa",
    placeholderHeightClass: "h-48 sm:h-52",
    placeholderTone: "from-zinc-800 via-[#181715] to-neutral-950",
  },
  {
    id: "photo-9",
    category: "BUNGLOWS & VILLAS",
    src: "/images/gallery/villa-4.jpg",
    alt: "Contemporary Courtyard Villa",
    placeholderHeightClass: "h-48 sm:h-52",
    placeholderTone: "from-stone-800 via-[#191714] to-neutral-950",
  },
  {
    id: "photo-10",
    category: "BUNGLOWS & VILLAS",
    src: "/images/gallery/villa-5.jpg",
    alt: "Architectural Residence Study",
    placeholderHeightClass: "h-48 sm:h-52",
    placeholderTone: "from-neutral-800 via-[#171719] to-neutral-950",
  },
];

function GalleryPortfolioView() {
  const searchParams = useSearchParams();
  const queryCategory = searchParams.get("category") as CategoryFilter | null;

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("ALL");
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (queryCategory && FILTER_CATEGORIES.includes(queryCategory)) {
      setSelectedCategory(queryCategory);
    }
  }, [queryCategory]);

  const filteredPhotos =
    selectedCategory === "ALL"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const getCountForCategory = (cat: CategoryFilter) =>
    cat === "ALL"
      ? GALLERY_PHOTOS.length
      : GALLERY_PHOTOS.filter((p) => p.category === cat).length;

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || filteredPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % filteredPhotos.length
    );
  }, [lightboxIndex, filteredPhotos.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || filteredPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [lightboxIndex, filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  const activeLightboxPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <div className="w-full bg-black pt-20 text-white md:pt-24">
      {/* Subtle Top Luxury Gold Hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C8A97E]/35 to-transparent" />

      {/* Filter Buttons Bar */}
      <div className="w-full bg-black px-4 py-8 sm:px-8 md:py-10">
        <div
          role="tablist"
          aria-label="Gallery Category Filters"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-5"
        >
          {FILTER_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count = getCountForCategory(category);
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`group flex min-w-[130px] items-center justify-center gap-2 border px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] transition-all duration-300 sm:min-w-[165px] sm:px-6 sm:py-3 sm:text-[11px] ${
                  isActive
                    ? "border-[#C8A97E] bg-[#C8A97E]/12 text-white shadow-[0_0_24px_rgba(200,169,126,0.18)]"
                    : "border-white/15 bg-[#09090b] text-neutral-400 hover:border-[#C8A97E]/70 hover:text-neutral-100"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[9px] transition-colors ${
                    isActive
                      ? "text-[#E6CFAF]"
                      : "text-neutral-500 group-hover:text-[#C8A97E]"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Zero-Gap Natural-Size Masonry Columns */}
      <div className="w-full overflow-hidden bg-black">
        <div className="columns-1 gap-0 space-y-0 sm:columns-2 lg:columns-4">
          {filteredPhotos.map((photo, idx) => {
            const isImageReady = Boolean(loadedMap[photo.id]);
            return (
              <div
                key={photo.id}
                onClick={() => setLightboxIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                aria-label={`Preview ${photo.alt}`}
                className="group relative block w-full cursor-pointer break-inside-avoid overflow-hidden bg-neutral-950 focus:outline-none"
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    isImageReady
                      ? "h-auto"
                      : `${photo.placeholderHeightClass ?? "h-56"} bg-gradient-to-br ${
                          photo.placeholderTone ??
                          "from-stone-900 via-neutral-900 to-neutral-950"
                        }`
                  }`}
                >
                  {/* Natural Aspect Ratio Photo (No cropping, no forced height) */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    onLoad={() =>
                      setLoadedMap((prev) => ({ ...prev, [photo.id]: true }))
                    }
                    onError={() =>
                      setLoadedMap((prev) => ({ ...prev, [photo.id]: false }))
                    }
                    className={`block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                      isImageReady ? "opacity-100" : "sr-only"
                    }`}
                  />

                  {/* Subtle Blueprint Grid Before Photo File Is Added */}
                  {!isImageReady && (
                    <div
                      className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-35"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                      }}
                    />
                  )}

                  {/* Smooth Hover Glow & Gold Rim Reaction */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(230,207,175,0.18),transparent_72%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/0 transition-all duration-300 group-hover:ring-[#C8A97E]/60" />

                  {/* Top-Right Hover Expand Badge */}
                  <div className="pointer-events-none absolute top-2.5 right-2.5 z-10 border border-[#C8A97E]/50 bg-black/75 px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.22em] text-[#E6CFAF] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 -translate-y-1">
                    Preview
                  </div>

                  {/* Official AuraLine Logo Mark in Bottom-Left Corner */}
                  <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1.5 border border-white/10 bg-black/60 px-2 py-1 backdrop-blur-[2px] transition-all duration-300 group-hover:border-[#C8A97E]/50 group-hover:bg-black/85">
                    <svg
                      width="26"
                      height="14"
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
                    <span className="text-[8px] font-light tracking-[0.14em] text-neutral-200">
                      AuraLine Design
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Luxury Lightbox Modal */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden border border-[#C8A97E]/40 bg-[#09090c] shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C8A97E]">
                  {activeLightboxPhoto.category}
                </span>
                <span className="text-neutral-600">•</span>
                <span className="text-xs font-light text-neutral-200">
                  {activeLightboxPhoto.alt}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[10px] tracking-[0.2em] text-neutral-400">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-neutral-200 transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
                >
                  Close (Esc)
                </button>
              </div>
            </div>

            {/* Natural Size Image Preview */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-black p-4">
              {loadedMap[activeLightboxPhoto.id] ? (
                <img
                  src={activeLightboxPhoto.src}
                  alt={activeLightboxPhoto.alt}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              ) : (
                <div
                  className={`flex h-64 w-full max-w-xl flex-col items-center justify-center border border-white/10 bg-gradient-to-br ${
                    activeLightboxPhoto.placeholderTone ??
                    "from-stone-900 via-neutral-900 to-neutral-950"
                  } p-6 text-center`}
                >
                  <p className="font-display text-sm uppercase tracking-[0.2em] text-[#E6CFAF]">
                    {activeLightboxPhoto.alt}
                  </p>
                  <p className="mt-2 text-xs font-light text-neutral-400">
                    Place image at{" "}
                    <code className="text-neutral-200">
                      public{activeLightboxPhoto.src}
                    </code>
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Prev / Next Controls */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#0b0b0e] px-5 py-3">
              <button
                type="button"
                onClick={handlePrev}
                className="border border-white/15 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-200 transition hover:border-[#C8A97E] hover:text-[#E6CFAF]"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="border border-[#C8A97E]/60 bg-[#C8A97E]/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#E6CFAF] transition hover:bg-[#C8A97E] hover:text-neutral-950"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GalleryPage() {
  return (
    <main className="min-h-screen w-full bg-black text-white">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center bg-black text-xs uppercase tracking-[0.26em] text-neutral-400">
            Loading Gallery...
          </div>
        }
      >
        <GalleryPortfolioView />
      </Suspense>
      <SiteFooter />
      <WhatsAppButton />
    </main>
  );
}