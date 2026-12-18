"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  Heart,
  Home,
  MessageCircle,
  Sparkles,
  Sun,
  Users,
  X,
} from "lucide-react";
import { LOCATION_INFO } from "@/data/siteContent";
import { EDITORIAL_EASE } from "@/lib/motion";

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

type OccasionType =
  | "Romantic Date"
  | "Family Gathering"
  | "Friends Hangout"
  | "Special Celebration"
  | "Coffee & Quiet Work";

type SeatingType =
  | "Indoor Cozy Lounge"
  | "Outdoor / Patio Table"
  | "Either / Best Available";

const OCCASIONS: Array<{
  id: OccasionType;
  label: string;
  hint: string;
  icon: typeof Heart;
}> = [
  { id: "Romantic Date", label: "Date", hint: "Intimate table for two", icon: Heart },
  {
    id: "Family Gathering",
    label: "Family",
    hint: "Comfortable group dining",
    icon: Home,
  },
  {
    id: "Friends Hangout",
    label: "Friends",
    hint: "Relaxed shared plates",
    icon: Users,
  },
  {
    id: "Special Celebration",
    label: "Celebration",
    hint: "Birthday or anniversary",
    icon: Sparkles,
  },
  {
    id: "Coffee & Quiet Work",
    label: "Coffee Stop",
    hint: "Quiet corner & brews",
    icon: Coffee,
  },
];

const SEATING_OPTIONS: Array<{
  id: SeatingType;
  label: string;
  note: string;
}> = [
  {
    id: "Indoor Cozy Lounge",
    label: "Inside Table",
    note: "Climate-controlled warm lounge",
  },
  {
    id: "Outdoor / Patio Table",
    label: "Outside Table",
    note: "Open-air request (subject to availability)",
  },
  {
    id: "Either / Best Available",
    label: "Either",
    note: "Best quiet spot ready",
  },
];

const SPECIAL_TAGS = [
  "Candlelight Table Setup",
  "Birthday Cake / Surprise",
  "Quiet Corner Seat",
  "Jain / No Onion-Garlic",
  "Window Seating",
  "Baby Chair Needed",
];

const HOURS = ["10", "11", "12", "01", "02", "03", "04", "05", "06", "07", "08", "09"];
const MINUTES = ["00", "15", "30", "45"];

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const prefersReducedMotion = useReducedMotion();

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [occasion, setOccasion] = useState<OccasionType>("Romantic Date");
  const [seating, setSeating] = useState<SeatingType>("Indoor Cozy Lounge");
  const [guests, setGuests] = useState("2 Guests");
  const [bookingDate, setBookingDate] = useState("");
  const [hour, setHour] = useState("07");
  const [minute, setMinute] = useState("30");
  const [period, setPeriod] = useState<"AM" | "PM">("PM");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [specialNote, setSpecialNote] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const toggleSpecialTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const formattedTime = `${hour}:${minute} ${period}`;

  const summaryMessage = useMemo(() => {
    const specialList = [
      ...selectedTags,
      ...(specialNote.trim() ? [specialNote.trim()] : []),
    ];
    return [
      `Hello Loft Cafe & Restaurant (Mathura),`,
      `I'd like to request a table reservation:`,
      `• Name: ${guestName || "Guest"}`,
      guestPhone.trim() ? `• Contact: ${guestPhone.trim()}` : null,
      `• Gathering Type: ${occasion}`,
      `• Seating Preference: ${seating}`,
      `• Party Size: ${guests}`,
      `• Date: ${bookingDate || "Flexible / Today"}`,
      `• Preferred Time: ${formattedTime}`,
      specialList.length > 0
        ? `• Special Requests: ${specialList.join(" | ")}`
        : `• Special Requests: None`,
    ]
      .filter(Boolean)
      .join("\n");
  }, [
    guestName,
    guestPhone,
    occasion,
    seating,
    guests,
    bookingDate,
    formattedTime,
    selectedTags,
    specialNote,
  ]);

  const whatsappHref = `https://wa.me/${LOCATION_INFO.whatsapp.numberE164}?text=${encodeURIComponent(
    summaryMessage
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setCopied(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Reserve a Table — Loft Cafe & Restaurant"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/80 p-3 backdrop-blur-[2px] sm:p-6"
          onClick={resetAndClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-sand bg-ivory text-charcoal shadow-[0_32px_75px_rgba(37,26,22,0.38)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-sand bg-linen px-6 py-4 sm:px-8 sm:py-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-terracotta">
                  LOFT CAFE &amp; RESTAURANT · MATHURA
                </p>
                <h2 className="mt-1 font-serif text-2xl font-medium text-espresso sm:text-3xl">
                  Plan Your Table Experience
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close reservation dialog"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-sand bg-ivory text-espresso transition-colors hover:border-espresso"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-6">
                  <div className="border border-olive/40 bg-olive/10 p-5 sm:p-6">
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-olive"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-serif text-2xl font-medium text-espresso">
                          Your Table Request Is Ready
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-charcoal/80">
                          Send your pre-filled reservation slip directly to Loft
                          Cafe&apos;s WhatsApp desk ({LOCATION_INFO.phone.value})
                          or copy the summary to share when calling.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Structured Summary Slip */}
                  <div className="border border-sand bg-linen/70 p-5">
                    <p className="border-b border-sand pb-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                      Reservation Summary
                    </p>
                    <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">
                          Guest
                        </dt>
                        <dd className="font-medium text-espresso">
                          {guestName}
                          {guestPhone ? ` · ${guestPhone}` : ""}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">
                          Occasion
                        </dt>
                        <dd className="font-medium text-espresso">{occasion}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">
                          Seating Choice
                        </dt>
                        <dd className="font-medium text-espresso">{seating}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">
                          Party &amp; Timing
                        </dt>
                        <dd className="font-medium text-espresso">
                          {guests} · {bookingDate || "Flexible Date"} ·{" "}
                          {formattedTime}
                        </dd>
                      </div>
                      {(selectedTags.length > 0 || specialNote.trim()) && (
                        <div className="sm:col-span-2">
                          <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">
                            Special Touches
                          </dt>
                          <dd className="mt-0.5 font-medium text-espresso">
                            {[
                              ...selectedTags,
                              ...(specialNote.trim() ? [specialNote.trim()] : []),
                            ].join(", ")}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  {/* Dispatch Actions */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer border border-sand px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-espresso"
                    >
                      Edit Details
                    </button>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex cursor-pointer items-center gap-2 border border-espresso bg-ivory px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:bg-linen"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-olive" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Summary
                          </>
                        )}
                      </button>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-terracotta"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Send via WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* 1. Occasion / Gathering Selector */}
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                      1 · What brings you in?
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                      {OCCASIONS.map((item) => {
                        const Icon = item.icon;
                        const active = occasion === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setOccasion(item.id)}
                            aria-pressed={active}
                            className={`flex cursor-pointer flex-col items-start border p-3 text-left transition-colors ${
                              active
                                ? "border-espresso bg-espresso text-ivory"
                                : "border-sand bg-linen/50 text-charcoal hover:border-espresso/60"
                            }`}
                          >
                            <Icon
                              className="h-4 w-4 text-terracotta"
                              aria-hidden="true"
                            />
                            <span className="mt-2 text-xs font-semibold tracking-wide">
                              {item.label}
                            </span>
                            <span
                              className={`mt-0.5 text-[10px] leading-tight ${
                                active ? "text-sand/80" : "text-muted"
                              }`}
                            >
                              {item.hint}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Seating Environment: Inside vs Outside */}
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                      2 · Table Setting Preference
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {SEATING_OPTIONS.map((opt) => {
                        const active = seating === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSeating(opt.id)}
                            aria-pressed={active}
                            className={`flex cursor-pointer items-start gap-2.5 border p-3.5 text-left transition-colors ${
                              active
                                ? "border-terracotta bg-terracotta/10 text-espresso"
                                : "border-sand bg-linen/40 text-charcoal hover:border-espresso/50"
                            }`}
                          >
                            <Sun
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                active ? "text-terracotta" : "text-muted"
                              }`}
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.12em]">
                                {opt.label}
                              </p>
                              <p className="mt-0.5 text-[11px] text-muted">
                                {opt.note}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Date, Guests & Explicit AM/PM Timing */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="booking-date"
                        className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted"
                      >
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="mt-1.5 w-full border border-sand bg-linen/50 px-3 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <label
                        htmlFor="party-size"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted"
                      >
                        Guests
                      </label>
                      <select
                        id="party-size"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1.5 w-full border border-sand bg-linen/50 px-3 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                      >
                        <option>2 Guests</option>
                        <option>3–4 Guests</option>
                        <option>5–6 Guests</option>
                        <option>7–10+ Group</option>
                      </select>
                    </div>

                    <div className="sm:col-span-5">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Time (AM / PM)
                      </span>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <select
                          aria-label="Hour"
                          value={hour}
                          onChange={(e) => setHour(e.target.value)}
                          className="w-full border border-sand bg-linen/50 px-2.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                        >
                          {HOURS.map((h) => (
                            <option key={h} value={h}>
                              {h}
                            </option>
                          ))}
                        </select>
                        <span className="text-muted">:</span>
                        <select
                          aria-label="Minute"
                          value={minute}
                          onChange={(e) => setMinute(e.target.value)}
                          className="w-full border border-sand bg-linen/50 px-2.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                        >
                          {MINUTES.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>

                        <div
                          role="group"
                          aria-label="Select AM or PM"
                          className="inline-flex shrink-0 border border-sand bg-linen/60 p-0.5"
                        >
                          {(["AM", "PM"] as const).map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setPeriod(p)}
                              aria-pressed={period === p}
                              className={`cursor-pointer px-2.5 py-2 text-xs font-semibold transition-colors ${
                                period === p
                                  ? "bg-espresso text-ivory"
                                  : "text-charcoal/70 hover:text-espresso"
                              }`}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4. Special Touches & Notes */}
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      4 · Anything Special? (Optional)
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SPECIAL_TAGS.map((tag) => {
                        const selected = selectedTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleSpecialTag(tag)}
                            aria-pressed={selected}
                            className={`cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors ${
                              selected
                                ? "border-terracotta bg-terracotta text-ivory"
                                : "border-sand bg-linen/50 text-charcoal/85 hover:border-espresso"
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>

                    <textarea
                      id="special-notes"
                      rows={2}
                      value={specialNote}
                      onChange={(e) => setSpecialNote(e.target.value)}
                      placeholder="Write any special request — surprise setup, anniversary flowers, dietary notes, or preferred seating..."
                      className="mt-3 w-full border border-sand bg-linen/50 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/65 focus:border-espresso focus:outline-none"
                    />
                  </div>

                  {/* 5. Guest Contact Details */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guest-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted"
                      >
                        Your Name *
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Enter your name"
                        className="mt-1.5 w-full border border-sand bg-linen/50 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/65 focus:border-espresso focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guest-phone"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted"
                      >
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="guest-phone"
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full border border-sand bg-linen/50 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/65 focus:border-espresso focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Submit Actions */}
                  <div className="flex flex-col justify-between gap-3 border-t border-sand pt-5 sm:flex-row sm:items-center">
                    <p className="text-[11px] text-muted">
                      Open daily {LOCATION_INFO.hours.value} · Pure Vegetarian
                    </p>
                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={resetAndClose}
                        className="cursor-pointer border border-sand px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-espresso"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="cursor-pointer bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-terracotta"
                      >
                        Prepare Table Request
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
