"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Mail } from "lucide-react";
import { FINAL_CTA_CONTENT, LOCATION_INFO } from "@/data/siteContent";
import { SITE_MEDIA } from "@/data/mediaAssets";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface FinalCTAProps {
  onOpenReserve: () => void;
}

export function FinalCTA({ onOpenReserve }: FinalCTAProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-espresso py-24 text-ivory sm:py-32 lg:py-36">
      {/* Background Atmospheric Photography */}
      <Image
        src={SITE_MEDIA.finalCtaBg.src}
        alt={SITE_MEDIA.finalCtaBg.alt}
        fill
        sizes="100vw"
        className="object-cover object-center opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/75 to-espresso/60"
      />

      {/* Restrained Editorial Foreground */}
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={staggerContainerVariants}
        className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8"
      >
        <motion.p
          variants={fadeUpVariants}
          className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sand"
        >
          {FINAL_CTA_CONTENT.eyebrow}
        </motion.p>

        <motion.h2
          variants={fadeUpVariants}
          className="mt-5 font-serif text-[clamp(2.6rem,5.2vw,4.6rem)] font-medium leading-[1.03] tracking-[-0.02em] text-ivory"
        >
          {FINAL_CTA_CONTENT.headline}
        </motion.h2>

        <motion.p
          variants={fadeUpVariants}
          className="mx-auto mt-6 max-w-[44ch] text-base leading-[1.7] text-sand/90 sm:text-lg"
        >
          {FINAL_CTA_CONTENT.supportingText}
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={LOCATION_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-terracotta px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-terracotta-deep"
          >
            <span>{FINAL_CTA_CONTENT.primaryButton}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenReserve}
            className="inline-flex cursor-pointer items-center gap-2.5 border border-ivory/45 bg-espresso/60 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-[2px] transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-espresso"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{FINAL_CTA_CONTENT.secondaryButton}</span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
