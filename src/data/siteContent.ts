export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Our Story", href: "#our-story", id: "our-story" },
  { label: "Menu", href: "#menu", id: "menu" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const HERO_CONTENT = {
  locationLabel: "MATHURA, INDIA · NH-2",
  dietaryLabel: "Pure Vegetarian",
  headlineLine1: "Good Food.",
  headlineLine2: "Better Moments.",
  supportingCopy:
    "From comforting North Indian favourites to Italian classics, discover a place where every meal becomes a reason to stay a little longer.",
  primaryCta: "Explore Our Menu",
  secondaryCta: "Discover Loft",
  locationCaption:
    "Located inside Hotel Spiti, Near Mandi Samiti Crossing, NH-2, Mathura.",
};

export const INTRO_CONTENT = {
  eyebrow: "MORE THAN JUST A MEAL",
  headline: "Where good taste meets good company.",
  copy: "Loft Cafe brings together the comfort of familiar flavours and the excitement of exploring something new. Whether you are here for a relaxed coffee, a hearty North Indian meal or an Italian favourite, there is always something worth coming back for.",
  highlights: [
    {
      title: "Pure Vegetarian Dining",
      detail: "Thoughtfully prepared vegetarian plates across every service.",
    },
    {
      title: "North Indian & Italian Cuisine",
      detail: "Comforting curries, tandoori breads, pizzas, pasta & café brews.",
    },
    {
      title: "A Place to Connect",
      detail: "Cozy climate-controlled seating for dates, families, and friends.",
    },
  ],
};

export const WHY_LOFT_ITEMS = [
  {
    number: "01",
    title: "Pure Vegetarian",
    description: "A dining experience dedicated to vegetarian food.",
    icon: "leaf" as const,
  },
  {
    number: "02",
    title: "Two Culinary Worlds",
    description: "North Indian comfort and Italian-inspired favourites.",
    icon: "utensils" as const,
  },
  {
    number: "03",
    title: "A Welcoming Space",
    description: "An inviting setting for casual meals and time together.",
    icon: "armchair" as const,
  },
  {
    number: "04",
    title: "Everyday Moments",
    description: "From quick refreshments to relaxed dining experiences.",
    icon: "coffee" as const,
  },
];

export const LOCATION_INFO = {
  eyebrow: "PLAN YOUR VISIT",
  headline: "Find Your Way to Loft.",
  subcopy:
    "Easy highway access near Mandi Samiti Crossing on NH-2 — welcoming Mathura locals, families, couples, and travellers for relaxed vegetarian dining.",
  address: {
    label: "Address",
    value: "NH-2, Hotel Spiti, Near Mandi Samiti Crossing, Mathura 281004",
    verificationNote:
      "Mandi Bypass / NH-2 Delhi–Agra Corridor, Mathura, Uttar Pradesh, India.",
  },
  hours: {
    label: "Opening Hours",
    value: "10:00 AM – 11:00 PM Daily",
    verificationNote:
      "Listed service window — call ahead on holidays or late evenings to confirm.",
  },
  phone: {
    label: "Contact Number",
    value: "+91 70550 00577",
    rawHref: "tel:+917055000577",
    verificationNote:
      "Listed restaurant desk · Alternate: +91 84395 66101",
  },
  whatsapp: {
    label: "Table Booking & WhatsApp",
    numberE164: "917055000577",
    cta: "Book via WhatsApp",
  },
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Loft+Cafe+Hotel+Spiti+NH-2+Mandi+Samiti+Crossing+Mathura+281004",
  directionsLabel: "Get Directions on Google Maps",
  instagramPlaceholder: "@loftcafe.mathura (Connect Handle)",
};

export const FINAL_CTA_CONTENT = {
  eyebrow: "LOFT CAFE & RESTAURANT · MATHURA",
  headline: "Your Next Favourite Meal Awaits.",
  supportingText: "Good food, warm moments and a place worth returning to.",
  primaryButton: "Get Directions",
  secondaryButton: "Reserve or Contact Loft",
};

export const FOOTER_CONTENT = {
  brandDescription:
    "A contemporary pure vegetarian dining destination near Mandi Samiti Crossing, NH-2 in Mathura — bringing together North Indian warmth, Italian classics, and unhurried café moments.",
  copyright: "© 2026 Loft Cafe & Restaurant, Mathura. All rights reserved.",
  demoAttribution:
    "Concept & digital presentation by LazyBugs · Address & hours sourced from shared Mathura listing.",
};
