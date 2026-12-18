"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MENU_CATEGORIES, MENU_HEADER, MenuCategory } from "@/data/menuData";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface MenuShowcaseProps {
  onSelectCategory: (category: MenuCategory) => void;
}

export function MenuShowcase({ onSelectCategory }: MenuShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="menu" className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
          className="grid grid-cols-1 items-end gap-6 border-b border-sand pb-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <motion.p
              variants={fadeUpVariants}
              className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta"
            >
              {MENU_HEADER.eyebrow}
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,4rem)] font-medium leading-[1.03] tracking-[-0.02em] text-espresso"
            >
              <span className="block">{MENU_HEADER.headlineLine1}</span>
              <span className="block italic text-terracotta">
                {MENU_HEADER.headlineLine2}
              </span>
            </motion.h2>
          </div>

          <motion.div variants={fadeUpVariants} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[44ch] text-base leading-[1.7] text-charcoal/85">
              {MENU_HEADER.supportingText}
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted">
              Pure Vegetarian · Sample layout preview pending final menu
            </p>
          </motion.div>
        </motion.div>

        {/* Three Editorial Category Pillars */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
          className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 lg:gap-11"
        >
          {MENU_CATEGORIES.map((category) => (
            <motion.article
              key={category.id}
              variants={fadeUpVariants}
              className="group flex flex-col justify-between border-b border-sand pb-8"
            >
              <div>
                {/* Hero Culinary Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-linen">
                  <Image
                    src={category.image.src}
                    alt={category.image.alt}
                    width={category.image.width}
                    height={category.image.height}
                    sizes="(max-width: 768px) 100vw, 32vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 bg-ivory/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-espresso backdrop-blur-[2px]">
                    {category.indexLabel} · Pure Veg
                  </span>
                </div>

                {/* Heading & Editorial Summary */}
                <div className="mt-6">
                  <h3 className="font-serif text-3xl font-medium tracking-[0.02em] text-espresso">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-olive">
                    {category.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-[1.7] text-charcoal/85">
                    {category.description}
                  </p>

                  {/* Category Groupings */}
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.highlights.map((item) => (
                      <li
                        key={item}
                        className="border border-sand bg-linen/70 px-3 py-1 text-xs font-medium text-charcoal/85"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* View Menu Trigger */}
              <div className="mt-7 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-espresso transition-colors hover:text-terracotta"
                >
                  <span>View Menu</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
