"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/mediaAssets";
import {
  EDITORIAL_EASE,
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Cuisine",
  "Coffee",
  "Interiors",
  "Ambience",
];

export function Gallery() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedFilter, setSelectedFilter] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedFilter);

  const activeItem =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % visibleItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, visibleItems.length]);

  return (
    <section
      id="gallery"
      className="border-t border-sand bg-linen py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header & Editorial Category Filter */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
          className="flex flex-col justify-between gap-8 border-b border-sand pb-10 md:flex-row md:items-end"
        >
          <div>
            <motion.p
              variants={fadeUpVariants}
              className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta"
            >
              VISUAL GALLERY
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.8rem)] font-medium leading-[1.06] tracking-[-0.02em] text-espresso"
            >
              Inside the Table &amp; Room.
            </motion.h2>
          </div>

          <motion.div
            variants={fadeUpVariants}
            role="tablist"
            aria-label="Filter gallery by subject"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedFilter(category);
                    setActiveIndex(null);
                  }}
                  className={`cursor-pointer border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    isSelected
                      ? "border-espresso bg-espresso text-ivory"
                      : "border-sand bg-ivory/70 text-charcoal/80 hover:border-espresso hover:text-espresso"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Responsive Editorial Masonry Layout */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className="group relative block w-full cursor-pointer overflow-hidden bg-sand/30 text-left focus-visible:outline-terracotta"
              >
                <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />

                  {/* Subtle Hover / Focus Scrim + Caption Reveal */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100" />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-ivory opacity-0 translate-y-2 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sand">
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-medium">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-sand/85">
                        {item.caption}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ivory/40 bg-espresso/60 text-ivory">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Dialog */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} — Gallery Lightbox`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/95 p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-sand/20 bg-espresso-elevated text-ivory"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Lightbox Header */}
              <div className="flex items-center justify-between border-b border-sand/15 px-5 py-3.5">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-sand">
                  <span>
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(visibleItems.length).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="text-sand/40">
                    ·
                  </span>
                  <span className="text-terracotta">{activeItem.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-sand/25 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-espresso"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Image Viewport */}
              <div className="relative flex min-h-[45vh] max-h-[68vh] items-center justify-center bg-espresso p-3 sm:p-6">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  className="max-h-[62vh] w-auto max-w-full object-contain"
                />
              </div>

              {/* Bottom Caption & Controls */}
              <div className="flex flex-col justify-between gap-4 border-t border-sand/15 px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ivory">
                    {activeItem.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-sand/80">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visibleItems.length) %
                          visibleItems.length
                      )
                    }
                    aria-label="Previous gallery image"
                    className="inline-flex cursor-pointer items-center gap-2 border border-sand/25 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-espresso"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next gallery image"
                    className="inline-flex cursor-pointer items-center gap-2 border border-sand/25 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-espresso"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
