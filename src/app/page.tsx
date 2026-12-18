"use client";

import { useState } from "react";
import type { MenuCategory } from "@/data/menuData";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Introduction } from "@/components/Introduction";
import { MenuShowcase } from "@/components/MenuShowcase";
import { ThreeDShowcase } from "@/components/ThreeDShowcase";
import { Experience } from "@/components/Experience";
import { WhyLoft } from "@/components/WhyLoft";
import { Gallery } from "@/components/Gallery";
import { Location } from "@/components/Location";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { MenuPreviewModal } from "@/components/MenuPreviewModal";
import { ReservationModal } from "@/components/ReservationModal";

export default function HomePage() {
  const [selectedMenuCategory, setSelectedMenuCategory] =
    useState<MenuCategory | null>(null);
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-espresso focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ivory"
      >
        Skip to main content
      </a>

      {/* Section 01 — Navigation */}
      <Navbar onOpenReserve={() => setReserveOpen(true)} />

      <main id="main-content">
        {/* Section 02 — Hero Experience */}
        <Hero />

        {/* Section 03 — Restaurant Introduction */}
        <Introduction />

        {/* Section 04 — Food Experience / Signature Menu */}
        <MenuShowcase
          onSelectCategory={(category) => setSelectedMenuCategory(category)}
        />

        {/* Section 05 — Interactive 3D Food Showcase */}
        <ThreeDShowcase />

        {/* Section 06 — The Loft Experience */}
        <Experience />

        {/* Section 07 — Why Loft Cafe */}
        <WhyLoft />

        {/* Section 08 — Gallery */}
        <Gallery />

        {/* Section 09 — Location and Visit */}
        <Location onOpenReserve={() => setReserveOpen(true)} />

        {/* Section 10 — Final CTA */}
        <FinalCTA onOpenReserve={() => setReserveOpen(true)} />
      </main>

      {/* Section 11 — Footer */}
      <Footer />

      {/* Interactive Supporting Drawers */}
      <MenuPreviewModal
        activeCategory={selectedMenuCategory}
        onSelectCategory={(category) => setSelectedMenuCategory(category)}
        onClose={() => setSelectedMenuCategory(null)}
        onOpenReserve={() => setReserveOpen(true)}
      />

      <ReservationModal
        open={reserveOpen}
        onClose={() => setReserveOpen(false)}
      />
    </>
  );
}
