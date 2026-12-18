import { Leaf } from "lucide-react";
import {
  FOOTER_CONTENT,
  LOCATION_INFO,
  NAV_ITEMS,
} from "@/data/siteContent";

function InstagramOutlineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-sand/15 bg-espresso text-sand">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Identity */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-block">
              <span className="font-serif text-3xl font-semibold tracking-[0.14em] text-ivory">
                LOFT CAFE
              </span>
            </a>
            <p className="mt-4 max-w-[38ch] text-sm leading-[1.75] text-sand/80">
              {FOOTER_CONTENT.brandDescription}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 border border-sand/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-sand/85">
              <Leaf className="h-3.5 w-3.5 text-olive" aria-hidden="true" />
              <span>Pure Vegetarian Kitchen</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sand/75 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location, Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory">
              Visit &amp; Connect
            </h3>
            <div className="mt-5 space-y-3 text-sm text-sand/80">
              <p>{LOCATION_INFO.address.value}</p>
              <p>{LOCATION_INFO.hours.value}</p>
              <p>
                <a
                  href={LOCATION_INFO.phone.rawHref}
                  className="transition-colors hover:text-ivory"
                >
                  {LOCATION_INFO.phone.value}
                </a>
              </p>
            </div>

            <div className="mt-6">
              <a
                href="#contact"
                aria-label="Instagram profile placeholder — scroll to contact section"
                className="inline-flex items-center gap-2.5 border border-sand/25 px-4 py-2 text-xs font-medium tracking-wide text-ivory transition-colors hover:border-terracotta hover:bg-terracotta"
              >
                <InstagramOutlineIcon />
                <span>{LOCATION_INFO.instagramPlaceholder}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-sand/15 pt-7 text-xs text-sand/65 sm:flex-row sm:items-center">
          <p>{FOOTER_CONTENT.copyright}</p>
          <p>{FOOTER_CONTENT.demoAttribution}</p>
        </div>
      </div>
    </footer>
  );
}
