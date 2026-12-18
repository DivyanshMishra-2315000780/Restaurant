"use client";

import {
  Component,
  ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Coffee,
  Eye,
  Moon,
  Pause,
  Play,
  Rotate3d,
  Sun,
  Utensils,
} from "lucide-react";
import { SITE_MEDIA } from "@/data/mediaAssets";
import type { CulinaryStudy, LightingMood } from "@/components/ThreeDScene";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

const LazyThreeDScene = dynamic(() => import("@/components/ThreeDScene"), {
  ssr: false,
  loading: () => (
    <div className="relative h-full w-full overflow-hidden bg-espresso-elevated">
      <Image
        src={SITE_MEDIA.showcase3dFallback.src}
        alt={SITE_MEDIA.showcase3dFallback.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-espresso/45">
        <span className="border border-sand/30 bg-espresso/85 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory">
          Preparing 3D Culinary Stage...
        </span>
      </div>
    </div>
  ),
});

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

let cachedWebglSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebglSupport !== null) return cachedWebglSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedWebglSupport = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
    return cachedWebglSupport;
  } catch {
    cachedWebglSupport = false;
    return false;
  }
}

function subscribeDesktopMedia(callback: () => void) {
  const media = window.matchMedia("(min-width: 768px)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getDesktopMediaSnapshot() {
  return window.matchMedia("(min-width: 768px)").matches;
}

function subscribeNoop() {
  return () => {};
}

const STUDIES: Array<{
  id: CulinaryStudy;
  label: string;
  caption: string;
  icon: typeof Coffee;
}> = [
  {
    id: "espresso-croissant",
    label: "Espresso & Croissant",
    caption: "Latte rosette, rising steam & flaky pastry study",
    icon: Coffee,
  },
  {
    id: "artisan-pizza",
    label: "Wood-Fired Pizza",
    caption: "Blistered sourdough crust, mozzarella & basil",
    icon: Utensils,
  },
  {
    id: "porcelain-service",
    label: "Porcelain Service",
    caption: "Handcrafted teapot, cups & saucer arrangement",
    icon: Rotate3d,
  },
];

export function ThreeDShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [inView, setInView] = useState(false);
  const isDesktop = useSyncExternalStore(
    subscribeDesktopMedia,
    getDesktopMediaSnapshot,
    () => false
  );
  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    checkWebGLSupport,
    () => false
  );

  // Desktop renders 3D lazily in view; mobile starts lightweight static with tap-to-enable 3D option
  const [mobileOptIn, setMobileOptIn] = useState(false);
  const [viewMode, setViewMode] = useState<"3d" | "static">("3d");
  const [study, setStudy] = useState<CulinaryStudy>("espresso-croissant");
  const [mood, setMood] = useState<LightingMood>("morning");
  const [autoRotate, setAutoRotate] = useState(true);
  const [scrollOffset, setScrollOffset] = useState(0.5);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || prefersReducedMotion || !isDesktop) return;
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - rect.top) / total)
      );
      setScrollOffset(progress);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [inView, prefersReducedMotion, isDesktop]);

  const canRender3D =
    !prefersReducedMotion &&
    webglSupported &&
    viewMode === "3d" &&
    (isDesktop || mobileOptIn);

  const activeStudyMeta =
    STUDIES.find((item) => item.id === study) ?? STUDIES[0];

  const staticFallback = (
    <div className="relative h-full w-full overflow-hidden bg-espresso-elevated">
      <Image
        src={SITE_MEDIA.showcase3dFallback.src}
        alt={SITE_MEDIA.showcase3dFallback.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 to-transparent" />
      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 border-t border-sand/25 pt-3 text-[11px] uppercase tracking-[0.2em] text-sand">
        <span>Handcrafted Ceramic &amp; Brew Craft</span>
        {!isDesktop && !prefersReducedMotion && webglSupported && (
          <button
            type="button"
            onClick={() => {
              setMobileOptIn(true);
              setViewMode("3d");
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-sand/40 bg-espresso/80 px-3 py-1.5 text-[10px] font-semibold text-ivory"
          >
            <Rotate3d className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            Load 3D Stage
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section
      ref={containerRef}
      aria-label="Interactive Craft and Culinary 3D Showcase"
      className="relative overflow-hidden bg-espresso py-20 text-ivory sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Editorial Narrative & Study Controls */}
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariants}
          className="lg:col-span-5"
        >
          <motion.p
            variants={fadeUpVariants}
            className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta"
          >
            CRAFT IN THREE DIMENSIONS
          </motion.p>

          <motion.h2
            variants={fadeUpVariants}
            className="mt-4 font-serif text-[clamp(2.2rem,4.1vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-ivory"
          >
            Every Table Detail,
            <span className="mt-1 block italic text-sand">
              Considered Slowly.
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="mt-6 max-w-[44ch] text-base leading-[1.72] text-sand/85"
          >
            Great café hospitality lives in tactile details — silky espresso
            crema, flaky golden bakes, blistered oven crusts, and calm porcelain
            tableware prepared for unhurried conversation.
          </motion.p>

          {/* Interactive 3D Controls */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-8 space-y-6 border-t border-sand/20 pt-7"
          >
            {canRender3D && (
              <>
                {/* Culinary Study Switcher */}
                <div>
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-sand/70">
                    Culinary Table Study
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {STUDIES.map((item) => {
                      const Icon = item.icon;
                      const active = study === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setStudy(item.id)}
                          aria-pressed={active}
                          className={`flex cursor-pointer items-center gap-2 border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                            active
                              ? "border-terracotta bg-terracotta text-ivory"
                              : "border-sand/25 bg-espresso-elevated/60 text-sand/85 hover:border-ivory/60 hover:text-ivory"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="leading-tight">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Lighting & Motion Controls */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex border border-sand/25 p-1">
                    <button
                      type="button"
                      onClick={() => setMood("morning")}
                      className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                        mood === "morning"
                          ? "bg-ivory text-espresso"
                          : "text-sand/80 hover:text-ivory"
                      }`}
                    >
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      Morning
                    </button>
                    <button
                      type="button"
                      onClick={() => setMood("evening")}
                      className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                        mood === "evening"
                          ? "bg-terracotta text-ivory"
                          : "text-sand/80 hover:text-ivory"
                      }`}
                    >
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      Evening
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAutoRotate((prev) => !prev)}
                    aria-pressed={autoRotate}
                    className="inline-flex cursor-pointer items-center gap-1.5 border border-sand/25 px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-sand transition-colors hover:border-ivory hover:text-ivory"
                  >
                    {autoRotate ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        Pause Spin
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Auto Spin
                      </>
                    )}
                  </button>
                </div>
              </>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs text-sand/75">
              {!prefersReducedMotion && webglSupported && (isDesktop || mobileOptIn) && (
                <button
                  type="button"
                  onClick={() =>
                    setViewMode((prev) => (prev === "3d" ? "static" : "3d"))
                  }
                  className="inline-flex cursor-pointer items-center gap-2 border border-sand/25 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-sand transition-colors hover:border-ivory hover:text-ivory"
                >
                  {viewMode === "3d" ? (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Static Image
                    </>
                  ) : (
                    <>
                      <Rotate3d className="h-3.5 w-3.5" aria-hidden="true" />
                      Enable 3D View
                    </>
                  )}
                </button>
              )}

              <span className="text-[11px] tracking-wide text-sand/65">
                {canRender3D
                  ? "Drag to orbit 360° · Switch studies or daylight mood"
                  : "Static photography preview optimized for performance"}
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right 3D / Static Editorial Viewport */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.75 }}
          onPointerMove={(e) => {
            if (!canRender3D) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            setPointer({ x: nx, y: ny });
          }}
          onPointerLeave={() => setPointer({ x: 0, y: 0 })}
          className="relative lg:col-span-7"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-sand/20 bg-espresso-elevated shadow-[0_30px_70px_rgba(0,0,0,0.35)] sm:aspect-[16/11]">
            {canRender3D && inView ? (
              <WebGLErrorBoundary fallback={staticFallback}>
                <LazyThreeDScene
                  mood={mood}
                  study={study}
                  autoRotate={autoRotate}
                  scrollOffset={scrollOffset}
                  pointer={pointer}
                />
              </WebGLErrorBoundary>
            ) : (
              staticFallback
            )}

            {canRender3D && inView && (
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-sand/75">
                <span>{activeStudyMeta.caption}</span>
                <span>Drag to Orbit</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
