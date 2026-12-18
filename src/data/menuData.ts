import { MediaAsset, SITE_MEDIA } from "./mediaAssets";

export interface MenuPreviewEntry {
  slotLabel: string;
  sectionHint: string;
  placeholderDescription: string;
}

export interface MenuCategory {
  id: "north-indian" | "italian" | "cafe-favourites";
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: MediaAsset;
  placeholderNotice: string;
  previewSlots: MenuPreviewEntry[];
}

export const MENU_HEADER = {
  eyebrow: "FOOD EXPERIENCE",
  headlineLine1: "Made to Crave.",
  headlineLine2: "Served to Remember.",
  supportingText:
    "Explore flavours across two culinary worlds, brought together under one roof.",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "north-indian",
    indexLabel: "01",
    title: "NORTH INDIAN",
    subtitle: "Comforting Spice & Slow Simmered Classics",
    description:
      "Familiar vegetarian favourites prepared for lingering meals — from velvety gravies and freshly baked breads to complete plates made to share.",
    highlights: [
      "Rich curries",
      "Indian breads",
      "Traditional favourites",
      "Complete meal experiences",
    ],
    image: SITE_MEDIA.menuNorthIndian,
    placeholderNotice:
      "Design Placeholder Preview — Verified dish names and pricing will be populated once Loft Cafe supplies its final menu.",
    previewSlots: [
      {
        slotLabel: "Curries & Gravies · Placeholder Slot",
        sectionHint: "Rich Curries",
        placeholderDescription:
          "Reserved layout slot for verified vegetarian gravies and seasonal slow-cooked curries.",
      },
      {
        slotLabel: "Tandoor & Griddle · Placeholder Slot",
        sectionHint: "Indian Breads",
        placeholderDescription:
          "Reserved layout slot for verified artisanal flatbreads and classic accompaniments.",
      },
      {
        slotLabel: "Classics & Platters · Placeholder Slot",
        sectionHint: "Traditional Favourites & Complete Meals",
        placeholderDescription:
          "Reserved layout slot for verified regional vegetarian staples and complete meal combinations.",
      },
    ],
  },
  {
    id: "italian",
    indexLabel: "02",
    title: "ITALIAN",
    subtitle: "Hand-Stretched Crusts & Warm Pasta Bowls",
    description:
      "Contemporary vegetarian Italian plates built around bright tomato sauces, herbs, and golden bakes suited for casual lunches and evening tables.",
    highlights: [
      "Pizza",
      "Pasta",
      "Italian-inspired favourites",
    ],
    image: SITE_MEDIA.menuItalian,
    placeholderNotice:
      "Design Placeholder Preview — Specific pizza varieties, pasta selections, and prices await Loft Cafe confirmation.",
    previewSlots: [
      {
        slotLabel: "Baked Crusts · Placeholder Slot",
        sectionHint: "Pizza",
        placeholderDescription:
          "Reserved layout slot for verified stone-baked vegetarian pizzas and flatbreads.",
      },
      {
        slotLabel: "Warm Bowls · Placeholder Slot",
        sectionHint: "Pasta",
        placeholderDescription:
          "Reserved layout slot for verified pasta preparations and sauce pairings.",
      },
      {
        slotLabel: "Table Sides · Placeholder Slot",
        sectionHint: "Italian-Inspired Favourites",
        placeholderDescription:
          "Reserved layout slot for verified café-style starters, warm breads, and sharing plates.",
      },
    ],
  },
  {
    id: "cafe-favourites",
    indexLabel: "03",
    title: "CAFE FAVOURITES",
    subtitle: "Specialty Brews, Cool Sips & Sweet Finishes",
    description:
      "Built for slow mornings, unhurried catch-ups, and afternoon breaks — pairing freshly brewed coffee and cool drinks with approachable light bites.",
    highlights: [
      "Coffee",
      "Refreshments",
      "Desserts",
      "Light bites",
    ],
    image: SITE_MEDIA.menuCafeFavourites,
    placeholderNotice:
      "Design Placeholder Preview — Verified beverage menu, dessert selections, and café pricing will replace these slots before launch.",
    previewSlots: [
      {
        slotLabel: "Espresso & Brew Bar · Placeholder Slot",
        sectionHint: "Coffee",
        placeholderDescription:
          "Reserved layout slot for verified hot espresso drinks, milk coffees, and iced brews.",
      },
      {
        slotLabel: "Coolers & Shakes · Placeholder Slot",
        sectionHint: "Refreshments",
        placeholderDescription:
          "Reserved layout slot for verified seasonal coolers, teas, and chilled beverages.",
      },
      {
        slotLabel: "Sweet & Savoury · Placeholder Slot",
        sectionHint: "Desserts & Light Bites",
        placeholderDescription:
          "Reserved layout slot for verified bakery sweets, desserts, and quick café plates.",
      },
    ],
  },
];
