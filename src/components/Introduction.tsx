"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Leaf, Users, Utensils } from "lucide-react";
import { INTRO_CONTENT } from "@/data/siteContent";
import { SITE_MEDIA } from "@/data/mediaAssets";
import {
  fadeUpVariants,
  imageRevealVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

const HIGHLIGHT_ICONS = [Leaf, Utensils, Users] as const;

export function Introduction() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="our-story"
      className="border-y border-sand/80 bg-linen py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left Image Column */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={imageRevealVariants}
          className="lg:col-span-6"
        >
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-sand/40">
              <Image
                src={SITE_MEDIA.introCorner.src}
                alt={SITE_MEDIA.introCorner.alt}
                width={SITE_MEDIA.introCorner.width}
                height={SITE_MEDIA.introCorner.height}
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted">
              <span>Loft Cafe · Mathura</span>
              <span className="h-px flex-1 mx-4 bg-sand" aria-hidden="true" />
              <span>Timber &amp; Warm Light</span>
            </div>
          </div>
        </motion.div>

        {/* Right Editorial Content Column */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
          className="lg:col-span-6"
        >
          <motion.p
            variants={fadeUpVariants}
            className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta"
          >
            {INTRO_CONTENT.eyebrow}
          </motion.p>

          <motion.h2
            variants={fadeUpVariants}
            className="mt-4 font-serif text-[clamp(2.25rem,4.2vw,3.7rem)] font-medium leading-[1.06] tracking-[-0.02em] text-espresso"
          >
            {INTRO_CONTENT.headline}
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="mt-6 max-w-[50ch] text-base leading-[1.72] text-charcoal/85 sm:text-[1.06rem]"
          >
            {INTRO_CONTENT.copy}
          </motion.p>

          {/* Compact Hairline-Separated Experience Highlights */}
          <motion.ul
            variants={fadeUpVariants}
            className="mt-10 divide-y divide-sand border-y border-sand"
          >
            {INTRO_CONTENT.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx];
              return (
                <li
                  key={item.title}
                  className="flex items-start gap-4 py-4.5 sm:items-center"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-sand bg-ivory text-terracotta sm:mt-0">
                    <Icon className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 sm:w-full">
                    <h3 className="font-serif text-xl font-medium text-espresso">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted sm:text-right">
                      {item.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
