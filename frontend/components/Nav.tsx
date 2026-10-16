"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@iconify/react";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { CLINIC_NAME } from "@/lib/types";
import { MAIN_PHONE_DISPLAY, MAIN_PHONE_HREF } from "@/lib/clinics";
import DirectionsDialog from "./DirectionsDialog";

const LOGO_ICON = "mdi:tooth-outline";

// Quick-jump links, shown only once the bar has condensed into the pill.
const SECTION_LINKS = [
  { id: "services", label: "Services" },
  { id: "reviews", label: "Reviews" },
  { id: "intake-form", label: "Book" },
  { id: "location", label: "Hours & Location" },
];

const ease = [0.16, 1, 0.3, 1] as const;

// Short form for the nav — the full legal name ("Bright Smile Dental Clinic")
// stays in the Hero; this is a text-logo treatment, not a rename.
const LOGO_TEXT = CLINIC_NAME.replace(/\s+Clinic$/i, "");

// At the top of the page the bar has no chrome and reads as part of the
// hero; once the visitor starts scrolling it condenses into a floating
// glass pill.
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [directionsOpen, setDirectionsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for whichever section crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const { id } of SECTION_LINKS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-4">
        <div
          className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled
              ? "mt-3 h-14 rounded-full border border-white/60 bg-surface/75 pl-4 pr-2 shadow-[0_12px_36px_-14px_rgba(22,35,31,0.35)] backdrop-blur-xl sm:h-16 sm:pl-5"
              : "mt-0 h-20 rounded-none border border-transparent bg-transparent px-1 sm:h-24"
          }`}
        >
          <a href="#home" className="flex items-center gap-2 text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-[#faf7f2]">
              <Icon icon={LOGO_ICON} width={18} height={18} />
            </span>
            <span className="hidden text-base font-semibold tracking-tight min-[380px]:inline">{LOGO_TEXT}</span>
          </a>

          <AnimatePresence>
            {scrolled && (
              <motion.nav
                key="section-links"
                aria-label="Sections"
                className="hidden items-center gap-0.5 lg:flex"
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{
                  hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
                  show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
                }}
              >
                {SECTION_LINKS.map((link) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    variants={{
                      hidden: { opacity: 0, y: -6, filter: "blur(4px)" },
                      show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.4, ease } },
                    }}
                    className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      activeId === link.id ? "text-accent" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {activeId === link.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-accent-soft"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </motion.a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <a
              href={MAIN_PHONE_HREF}
              aria-label={`Call ${MAIN_PHONE_DISPLAY}`}
              className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink-muted transition-colors duration-200 hover:bg-accent-soft hover:text-ink"
            >
              <Phone className="h-4 w-4" strokeWidth={1.8} />
              <span className={scrolled ? "hidden xl:inline" : "hidden lg:inline"}>{MAIN_PHONE_DISPLAY}</span>
            </a>

            <button
              type="button"
              onClick={() => setDirectionsOpen(true)}
              aria-label="Directions"
              className="flex h-10 items-center gap-1.5 rounded-full border border-ink/15 px-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent/40 hover:bg-accent-soft sm:px-4"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.8} />
              <span className="hidden sm:inline">Directions</span>
            </button>

            <a
              href="#intake-form"
              className="btn-primary group inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-white"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Appointment</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </header>

      <DirectionsDialog open={directionsOpen} onClose={() => setDirectionsOpen(false)} />
    </>
  );
}
