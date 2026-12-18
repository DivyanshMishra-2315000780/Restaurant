"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/siteContent";
import { EDITORIAL_EASE } from "@/lib/motion";

interface NavbarProps {
  onOpenReserve: () => void;
}

export function Navbar({ onOpenReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -52% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-sand/90 bg-ivory/95 py-3 shadow-[0_8px_30px_rgba(37,26,22,0.06)] backdrop-blur-md"
            : "border-b border-transparent bg-ivory/70 py-4 backdrop-blur-[2px]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <a
            href="#home"
            className="group flex flex-col leading-none focus-visible:outline-terracotta"
            aria-label="Loft Cafe — Return to top"
          >
            <span className="font-serif text-[1.45rem] font-semibold tracking-[0.14em] text-espresso transition-colors group-hover:text-terracotta sm:text-[1.6rem]">
              LOFT CAFE
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.34em] text-muted">
              Mathura · Pure Veg
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                    isActive
                      ? "text-espresso"
                      : "text-charcoal/70 hover:text-espresso"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.35, ease: EDITORIAL_EASE }
                      }
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-terracotta"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenReserve}
              className="hidden cursor-pointer border border-espresso bg-espresso px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors duration-300 hover:border-terracotta hover:bg-terracotta sm:inline-flex"
            >
              Reserve a Table
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-sand bg-ivory text-espresso transition-colors hover:border-espresso lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-espresso px-6 pb-10 pt-6 text-ivory lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-sand/15 pb-4">
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-ivory">
                  LOFT CAFE
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.3em] text-sand/75">
                  Mathura, India
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-sand/30 text-ivory transition-colors hover:border-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile Primary Links"
              className="my-auto flex flex-col gap-5 py-8"
            >
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : 0.05 * idx,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`flex items-baseline justify-between border-b border-sand/15 pb-3 font-serif text-3xl tracking-tight transition-colors ${
                    activeId === item.id ? "text-terracotta" : "text-ivory"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-sand/55">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReserve();
                }}
                className="w-full cursor-pointer bg-terracotta px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-terracotta-deep"
              >
                Reserve a Table
              </button>
              <p className="text-center text-xs tracking-wide text-sand/70">
                Pure Vegetarian · North Indian &amp; Italian Cuisine
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
