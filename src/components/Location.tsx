"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { LOCATION_INFO } from "@/data/siteContent";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface LocationProps {
  onOpenReserve: () => void;
}

export function Location({ onOpenReserve }: LocationProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="border-t border-sand bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Practical Details Column */}
          <div className="lg:col-span-6">
            <motion.p
              variants={fadeUpVariants}
              className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta"
            >
              {LOCATION_INFO.eyebrow}
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="mt-4 font-serif text-[clamp(2.35rem,4.3vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.02em] text-espresso"
            >
              {LOCATION_INFO.headline}
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="mt-4 max-w-[46ch] text-base leading-[1.7] text-charcoal/85"
            >
              {LOCATION_INFO.subcopy}
            </motion.p>

            {/* Restaurant Visit Ledger */}
            <motion.dl
              variants={fadeUpVariants}
              className="mt-10 divide-y divide-sand border-y border-sand"
            >
              <div className="flex gap-4 py-5">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    {LOCATION_INFO.address.label}
                  </dt>
                  <dd className="mt-1 font-serif text-xl font-medium leading-snug text-espresso">
                    {LOCATION_INFO.address.value}
                  </dd>
                  <p className="mt-1 text-xs text-muted">
                    {LOCATION_INFO.address.verificationNote}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 py-5">
                <Clock
                  className="mt-1 h-4 w-4 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    {LOCATION_INFO.hours.label}
                  </dt>
                  <dd className="mt-1 font-serif text-xl font-medium text-espresso">
                    {LOCATION_INFO.hours.value}
                  </dd>
                  <p className="mt-1 text-xs text-muted">
                    {LOCATION_INFO.hours.verificationNote}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 py-5">
                <Phone
                  className="mt-1 h-4 w-4 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    {LOCATION_INFO.phone.label}
                  </dt>
                  <dd className="mt-1 font-serif text-xl font-medium text-espresso">
                    <a
                      href={LOCATION_INFO.phone.rawHref}
                      className="transition-colors hover:text-terracotta"
                    >
                      {LOCATION_INFO.phone.value}
                    </a>
                  </dd>
                  <p className="mt-1 text-xs text-muted">
                    {LOCATION_INFO.phone.verificationNote}
                  </p>
                </div>
              </div>
            </motion.dl>

            {/* Practical Conversion Buttons */}
            <motion.div
              variants={fadeUpVariants}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onOpenReserve}
                className="cursor-pointer bg-espresso px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-terracotta"
              >
                Reserve a Table
              </button>

              <button
                type="button"
                onClick={onOpenReserve}
                className="inline-flex cursor-pointer items-center gap-2.5 border border-olive/50 bg-olive/10 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors duration-300 hover:border-olive hover:bg-olive hover:text-ivory"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {LOCATION_INFO.whatsapp.cta}
              </button>
            </motion.div>
          </div>

          {/* Right Architectural Mathura Location Card & Directions */}
          <motion.div
            variants={fadeUpVariants}
            className="flex flex-col justify-between border border-sand bg-linen p-7 sm:p-10 lg:col-span-6"
          >
            <div>
              <div className="flex items-center justify-between border-b border-sand pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
                  NH-2 · Mandi Samiti Crossing
                </span>
                <span className="border border-sand bg-ivory px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                  Mathura 281004
                </span>
              </div>

              {/* Clean Architectural SVG Map Preview */}
              <div className="relative mt-6 aspect-[16/11] w-full overflow-hidden border border-sand bg-[#ECE4D4]">
                <svg
                  viewBox="0 0 640 420"
                  role="img"
                  aria-label="Architectural map preview for Loft Cafe at Hotel Spiti, NH-2 Near Mandi Samiti Crossing, Mathura"
                  className="h-full w-full"
                >
                  <rect width="640" height="420" fill="#ECE4D4" />
                  {/* Subtle Yamuna curve & street grid */}
                  <path
                    d="M 520 0 C 500 110, 545 200, 515 300 C 490 365, 520 400, 545 420"
                    fill="none"
                    stroke="#DCCBB5"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <g stroke="#DFD2BE" strokeWidth="1.5">
                    <line x1="0" y1="90" x2="640" y2="115" />
                    <line x1="0" y1="205" x2="640" y2="195" />
                    <line x1="0" y1="315" x2="640" y2="330" />
                    <line x1="125" y1="0" x2="145" y2="420" />
                    <line x1="275" y1="0" x2="260" y2="420" />
                    <line x1="405" y1="0" x2="390" y2="420" />
                  </g>
                  {/* NH-2 Corridor Diagonal */}
                  <path
                    d="M 55 340 Q 220 230 340 198 T 595 92"
                    fill="none"
                    stroke="#B9A388"
                    strokeWidth="6"
                  />
                  <text
                    x="130"
                    y="292"
                    fill="#7E6E5E"
                    fontSize="11"
                    letterSpacing="2"
                    transform="rotate(-21 130 292)"
                  >
                    NH-2 · DELHI – AGRA HIGHWAY
                  </text>
                  {/* Mandi Samiti Crossing Marker */}
                  <circle
                    cx="265"
                    cy="218"
                    r="11"
                    fill="none"
                    stroke="#A84F32"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  {/* Loft Cafe / Hotel Spiti Pin */}
                  <g transform="translate(322, 198)">
                    <circle r="34" fill="#A84F32" fillOpacity="0.14" />
                    <circle r="16" fill="#A84F32" fillOpacity="0.28" />
                    <circle r="7.5" fill="#A84F32" stroke="#F5F0E7" strokeWidth="2.5" />
                  </g>
                </svg>

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 border border-sand bg-ivory/95 px-4 py-3 backdrop-blur-[2px]">
                  <div>
                    <p className="font-serif text-lg font-medium text-espresso">
                      Loft Cafe &amp; Restaurant
                    </p>
                    <p className="text-[11px] text-muted">
                      Hotel Spiti, NH-2 · Near Mandi Samiti Crossing, Mathura
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive">
                    281004 · UP
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col justify-between gap-4 border-t border-sand pt-6 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-muted">
                Convenient NH-2 stopover near Mandi Samiti Crossing for locals
                and travellers.
              </p>
              <a
                href={LOCATION_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 border border-espresso bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-espresso transition-colors hover:bg-espresso hover:text-ivory"
              >
                <span>{LOCATION_INFO.directionsLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
