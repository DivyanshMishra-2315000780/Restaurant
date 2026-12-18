"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info, Leaf, X } from "lucide-react";
import { MENU_CATEGORIES, MenuCategory } from "@/data/menuData";
import { EDITORIAL_EASE } from "@/lib/motion";

interface MenuPreviewModalProps {
  activeCategory: MenuCategory | null;
  onSelectCategory: (category: MenuCategory) => void;
  onClose: () => void;
  onOpenReserve: () => void;
}

export function MenuPreviewModal({
  activeCategory,
  onSelectCategory,
  onClose,
  onOpenReserve,
}: MenuPreviewModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activeCategory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCategory, onClose]);

  return (
    <AnimatePresence>
      {activeCategory && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCategory.title} — Menu Structure Preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/80 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-sand bg-ivory text-charcoal shadow-[0_32px_70px_rgba(37,26,22,0.32)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-sand bg-linen px-6 py-5 sm:px-8">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-olive">
                  <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pure Vegetarian · Menu Architecture</span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-medium text-espresso sm:text-4xl">
                  {activeCategory.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu preview"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-sand bg-ivory text-espresso transition-colors hover:border-espresso"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Category Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Menu category tabs"
              className="flex flex-wrap gap-2 border-b border-sand px-6 py-3.5 sm:px-8"
            >
              {MENU_CATEGORIES.map((cat) => {
                const isSelected = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectCategory(cat)}
                    className={`cursor-pointer border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isSelected
                        ? "border-espresso bg-espresso text-ivory"
                        : "border-sand bg-linen text-charcoal/80 hover:border-espresso"
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            {/* Placeholder Transparency Notice */}
            <div className="px-6 pt-6 sm:px-8">
              <div className="flex items-start gap-3 border border-terracotta/30 bg-terracotta/8 px-4 py-3.5 text-xs leading-relaxed text-espresso">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                <p>{activeCategory.placeholderNotice}</p>
              </div>
            </div>

            {/* Structured Placeholder Layout Slots */}
            <div className="divide-y divide-sand px-6 py-4 sm:px-8">
              {activeCategory.previewSlots.map((slot) => (
                <div
                  key={slot.sectionHint}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                      {slot.slotLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-espresso">
                      {slot.sectionHint}
                    </h3>
                    <p className="mt-1 max-w-[52ch] text-sm text-charcoal/80">
                      {slot.placeholderDescription}
                    </p>
                  </div>
                  <span className="shrink-0 border border-sand bg-linen px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-muted">
                    Price TBD
                  </span>
                </div>
              ))}
            </div>

            {/* Footer Action */}
            <div className="flex flex-col justify-between gap-4 border-t border-sand bg-linen px-6 py-5 sm:flex-row sm:items-center sm:px-8">
              <p className="text-xs text-muted">
                Ready to update with verified Loft Cafe dishes &amp; prices.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenReserve();
                }}
                className="cursor-pointer bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-terracotta"
              >
                Reserve a Table
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
