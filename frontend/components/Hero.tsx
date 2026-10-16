"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { MapPin } from "lucide-react";
import { CLINIC_LOCATIONS, CLINIC_NAME } from "@/lib/types";
import { useReducedMotion } from "@/lib/useReducedMotion";
import HeroBackground from "./HeroBackground";
import { GradientShimmer } from "./ui/gradient-shimmer";

const ease = [0.16, 1, 0.3, 1] as const;

// Explicit two-line split so the title keeps its stacked shape at every
// width instead of stretching into one long line on wide screens.
const titleWords = CLINIC_NAME.split(" ");
const HERO_TITLE = [titleWords.slice(0, 2).join(" "), titleWords.slice(2).join(" ")].join("\n");

const badgeVariants: Variants = {
  hidden: { opacity: 0, y: -16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0, ease } },
};

const titleVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.15, ease } },
};

const subtitleVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.35, ease } },
};

const pillsContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.5 } },
};

const pillItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const badgeOpacity = useTransform(scrollY, [0, 400], [1, 0.3]);
  const reduceMotion = useReducedMotion();
  const [showScrollHint, setShowScrollHint] = useState(true);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowScrollHint(latest <= 100);
  });

  return (
    <section
      ref={heroRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pb-20 pt-[calc(5rem+5svh)]"
    >
      <HeroBackground scrollTarget={heroRef} />
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div variants={badgeVariants} initial="hidden" animate="show" className="mb-7">
          <motion.span
            style={reduceMotion ? undefined : { opacity: badgeOpacity }}
            className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/30 px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-muted backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Patient intake, triaged in minutes
          </motion.span>
        </motion.div>

        <motion.h1
          variants={titleVariants}
          initial="hidden"
          animate="show"
          className="text-balance text-[clamp(3rem,min(8vw,12.5svh),6.75rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink"
        >
          <GradientShimmer
            as="span"
            gradient={[
              { color: "#16231f", position: 0 },
              { color: "#0D9488", position: 0.35 },
              { color: "#14B8A6", position: 0.55 },
              { color: "#10B981", position: 0.75 },
              { color: "#16231f", position: 1 },
            ]}
            easing="gentle"
            duration={2.4}
            spread={2.5}
            angle={105}
            pauseBetween={2500}
            baseColor="#16231f"
            style={{ whiteSpace: "pre-line" }}
          >
            {HERO_TITLE}
          </GradientShimmer>
        </motion.h1>

        <motion.p
          variants={subtitleVariants}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-ink-muted sm:text-xl"
        >
          Tell us what&rsquo;s going on. Our front desk calls back the people who
          need us most first &mdash; same-day emergencies before routine cleanings.
        </motion.p>

        <motion.div
          variants={pillsContainer}
          initial="hidden"
          animate="show"
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {CLINIC_LOCATIONS.map((loc) => (
            <motion.span
              key={loc}
              variants={pillItem}
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink backdrop-blur-sm transition-colors duration-200 hover:border-accent/40 hover:bg-accent-soft/60"
            >
              <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
              {loc}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {showScrollHint && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        >
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-accent/60"
          >
            <ChevronDownIcon />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
