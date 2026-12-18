"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SITE_MEDIA } from "@/data/mediaAssets";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

function subscribeMdMedia(callback: () => void) {
  const media = window.matchMedia("(min-width: 768px)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getMdSnapshot() {
  return window.matchMedia("(min-width: 768px)").matches;
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isTabletOrDesktop = useSyncExternalStore(
    subscribeMdMedia,
    getMdSnapshot,
    () => false
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const colAY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const colBY = useTransform(scrollYProgress, [0, 1], [-14, 16]);
  const enableParallax = isTabletOrDesktop && !prefersReducedMotion;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-y border-sand bg-[#EAE0D0] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Split Header */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <motion.p
              variants={fadeUpVariants}
              className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta"
            >
              THE LOFT EXPERIENCE
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,4rem)] font-medium leading-[1.04] tracking-[-0.02em] text-espresso"
            >
              <span className="block">Come for the Food.</span>
              <span className="block italic text-terracotta">
                Stay for the Feeling.
              </span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUpVariants}
            className="max-w-[44ch] text-base leading-[1.7] text-charcoal/85 lg:col-span-5"
          >
            Designed for the everyday cadence of Mathura — morning coffee stops,
            leisurely lunches over shared plates, and unhurried evenings with
            the people you love dining alongside.
          </motion.p>
        </motion.div>

        {/* Asymmetric 5-Moment Editorial Montage */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
          {/* Column 1: Café Interiors + Dining Tables */}
          <motion.div
            style={enableParallax ? { y: colAY } : undefined}
            className="flex flex-col gap-6 md:col-span-5 lg:gap-8"
          >
            <figure className="group overflow-hidden bg-sand/30">
              <div className="aspect-[3/4] overflow-hidden">
                <Image
                  src={SITE_MEDIA.expWoodDining.src}
                  alt={SITE_MEDIA.expWoodDining.alt}
                  width={SITE_MEDIA.expWoodDining.width}
                  height={SITE_MEDIA.expWoodDining.height}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-sand bg-ivory/80 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-charcoal/80">
                <span>Café Interiors</span>
                <span className="text-terracotta">Warm Timber</span>
              </figcaption>
            </figure>

            <figure className="group overflow-hidden bg-sand/30">
              <div className="aspect-[3/2] overflow-hidden">
                <Image
                  src={SITE_MEDIA.expCholePlate.src}
                  alt={SITE_MEDIA.expCholePlate.alt}
                  width={SITE_MEDIA.expCholePlate.width}
                  height={SITE_MEDIA.expCholePlate.height}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-sand bg-ivory/80 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-charcoal/80">
                <span>Food Presentation</span>
                <span className="text-terracotta">Plated Fresh</span>
              </figcaption>
            </figure>
          </motion.div>

          {/* Column 2: Friends Gathering + Dining Tables + Coffee & Desserts */}
          <motion.div
            style={enableParallax ? { y: colBY } : undefined}
            className="flex flex-col gap-6 md:col-span-7 md:pt-10 lg:gap-8"
          >
            <figure className="group overflow-hidden bg-sand/30">
              <div className="aspect-[16/10] overflow-hidden">
                <Image
                  src={SITE_MEDIA.expFriendsCups.src}
                  alt={SITE_MEDIA.expFriendsCups.alt}
                  width={SITE_MEDIA.expFriendsCups.width}
                  height={SITE_MEDIA.expFriendsCups.height}
                  sizes="(max-width: 768px) 100vw, 56vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-sand bg-ivory/80 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-charcoal/80">
                <span>Friends Sharing a Table</span>
                <span className="text-terracotta">Unrushed Hospitality</span>
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 lg:gap-8">
              <figure className="group flex flex-col overflow-hidden bg-sand/30 sm:col-span-7">
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={SITE_MEDIA.expTableGlass.src}
                    alt={SITE_MEDIA.expTableGlass.alt}
                    width={SITE_MEDIA.expTableGlass.width}
                    height={SITE_MEDIA.expTableGlass.height}
                    sizes="(max-width: 640px) 100vw, 32vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-sand bg-ivory/80 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-charcoal/80">
                  <span>Dining Tables</span>
                  <span className="text-terracotta">Day &amp; Dusk</span>
                </figcaption>
              </figure>

              <figure className="group flex flex-col overflow-hidden bg-sand/30 sm:col-span-5">
                <div className="aspect-[3/4] flex-1 overflow-hidden sm:aspect-auto">
                  <Image
                    src={SITE_MEDIA.expTiramisu.src}
                    alt={SITE_MEDIA.expTiramisu.alt}
                    width={SITE_MEDIA.expTiramisu.width}
                    height={SITE_MEDIA.expTiramisu.height}
                    sizes="(max-width: 640px) 100vw, 24vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-sand bg-ivory/80 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-charcoal/80">
                  <span>Dessert Moments</span>
                  <span className="text-terracotta">Sweet Pairings</span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
