"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight, Leaf, MapPin } from "lucide-react";
import { HERO_CONTENT } from "@/data/siteContent";
import { SITE_MEDIA } from "@/data/mediaAssets";
import { EDITORIAL_EASE } from "@/lib/motion";

function subscribeLgMedia(callback: () => void) {
  const media = window.matchMedia("(min-width: 1024px)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getLgSnapshot() {
  return window.matchMedia("(min-width: 1024px)").matches;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeLgMedia,
    getLgSnapshot,
    () => false
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mainImageY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const insetImageY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const enableParallax = isDesktop && !prefersReducedMotion;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="editorial-paper relative overflow-hidden bg-ivory pt-24 pb-16 sm:pt-28 sm:pb-24 lg:min-h-[92svh] lg:pt-32 lg:pb-24"
    >
      {/* Subtle architectural corner guideline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="h-px w-full bg-sand/70" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pt-6 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pt-10">
        {/* Left Editorial Column */}
        <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6 lg:pr-6">
          <div>
            {/* Location & Pure Veg Pill Row */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {HERO_CONTENT.locationLabel}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-sand" />
              <span className="inline-flex items-center gap-1.5 border border-olive/35 bg-olive/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                <Leaf className="h-3 w-3" aria-hidden="true" />
                {HERO_CONTENT.dietaryLabel}
              </span>
            </motion.div>

            {/* Editorial Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-serif text-[clamp(3.15rem,6.4vw,5.6rem)] font-medium leading-[0.96] tracking-[-0.025em] text-espresso"
            >
              <span className="block">{HERO_CONTENT.headlineLine1}</span>
              <span className="mt-1 block italic text-terracotta">
                {HERO_CONTENT.headlineLine2}
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-[44ch] text-base leading-[1.7] text-charcoal/85 sm:text-[1.08rem]"
            >
              {HERO_CONTENT.supportingCopy}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 bg-espresso px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-terracotta"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#our-story"
                className="group inline-flex items-center gap-2.5 border border-espresso/30 bg-transparent px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors duration-300 hover:border-espresso hover:bg-linen"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Quiet Neighbourhood Indicator */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EDITORIAL_EASE }}
            className="mt-12 flex items-center gap-3 border-t border-sand pt-5 text-xs tracking-[0.06em] text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
            <span>{HERO_CONTENT.locationCaption}</span>
          </motion.div>
        </div>

        {/* Right Layered Visual Composition */}
        <div className="order-1 relative lg:order-2 lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:ml-auto lg:max-w-none">
            {/* Background hairline architectural mat */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 hidden h-full w-full border border-sand sm:block lg:-right-4 lg:-top-4"
            />

            {/* Primary Architectural Interior Image */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              style={enableParallax ? { y: mainImageY } : undefined}
              className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30 sm:aspect-[5/4] lg:aspect-[11/10]"
            >
              <Image
                src={SITE_MEDIA.heroInterior.src}
                alt={SITE_MEDIA.heroInterior.alt}
                width={SITE_MEDIA.heroInterior.width}
                height={SITE_MEDIA.heroInterior.height}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent"
              />
            </motion.div>

            {/* Layered Secondary Detail Photograph */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
              style={enableParallax ? { y: insetImageY } : undefined}
              className="relative z-10 -mt-14 ml-4 w-44 border-4 border-ivory bg-espresso shadow-[0_24px_48px_rgba(37,26,22,0.18)] sm:-mt-20 sm:ml-6 sm:w-52 lg:-ml-10 lg:w-56"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <Image
                  src={SITE_MEDIA.heroEspressoDetail.src}
                  alt={SITE_MEDIA.heroEspressoDetail.alt}
                  width={SITE_MEDIA.heroEspressoDetail.width}
                  height={SITE_MEDIA.heroEspressoDetail.height}
                  priority
                  sizes="(max-width: 640px) 176px, 224px"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="bg-espresso px-3 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-sand">
                North Indian · Italian · Coffee
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
