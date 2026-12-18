"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Armchair, Coffee, Leaf, UtensilsCrossed } from "lucide-react";
import { WHY_LOFT_ITEMS } from "@/data/siteContent";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

const ICON_MAP = {
  leaf: Leaf,
  utensils: UtensilsCrossed,
  armchair: Armchair,
  coffee: Coffee,
} as const;

export function WhyLoft() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <motion.p
              variants={fadeUpVariants}
              className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta"
            >
              WHY LOFT CAFE
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.02em] text-espresso"
            >
              Built Around Honest Vegetarian Hospitality.
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="mt-5 max-w-[38ch] text-base leading-[1.7] text-charcoal/80"
            >
              Four quiet commitments that shape every meal, table setting, and
              shared pause at Loft Cafe.
            </motion.p>
          </div>

          {/* Right Architectural Numbered Ledger */}
          <motion.div
            variants={fadeUpVariants}
            className="grid grid-cols-1 divide-y divide-sand border-y border-sand sm:grid-cols-2 sm:divide-y-0 lg:col-span-8"
          >
            {WHY_LOFT_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              const isTopRow = idx < 2;
              const isLeftCol = idx % 2 === 0;
              return (
                <div
                  key={item.number}
                  className={`flex flex-col justify-between p-7 transition-colors duration-300 hover:bg-linen/70 sm:p-9 ${
                    isTopRow ? "sm:border-b sm:border-sand" : ""
                  } ${isLeftCol ? "sm:border-r sm:border-sand" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-medium italic text-terracotta">
                      {item.number}
                    </span>
                    <Icon
                      className="h-5 w-5 stroke-[1.5] text-olive"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-10">
                    <h3 className="font-serif text-2xl font-medium text-espresso">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.7] text-charcoal/80">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
