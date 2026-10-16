"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@iconify/react";
import { ArrowLeft, ChevronRight, MapPin, X } from "lucide-react";
import { CLINICS, googleMapsUrl, wazeUrl, type Clinic } from "@/lib/clinics";

const ease = [0.16, 1, 0.3, 1] as const;

// Two-step picker: which clinic → Google Maps or Waze. Closing it always
// returns the visitor to the hero.
export default function DirectionsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [clinic, setClinic] = useState<Clinic | null>(null);
  // false on the server and during hydration, true afterwards — gates the portal.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function handleClose() {
    onClose();
    setClinic(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="directions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/45 p-4 backdrop-blur-sm sm:items-center"
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="directions-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-[0_30px_80px_-20px_rgba(22,35,31,0.45)] sm:p-7"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {clinic && (
                  <button
                    type="button"
                    onClick={() => setClinic(null)}
                    aria-label="Back to clinics"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-accent-soft hover:text-ink"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <h2 id="directions-title" className="text-lg font-semibold tracking-tight text-ink">
                  {clinic ? `Directions to ${clinic.city}` : "Which clinic?"}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-accent-soft hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {!clinic ? (
                <motion.ul
                  key="clinics"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-2.5"
                >
                  {CLINICS.map((c) => (
                    <li key={c.city}>
                      <button
                        type="button"
                        onClick={() => setClinic(c)}
                        className="group flex w-full items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 text-left transition-all hover:border-accent/40 hover:bg-accent-soft"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                          <MapPin className="h-5 w-5" strokeWidth={1.8} />
                        </span>
                        <span className="flex-1">
                          <span className="block font-semibold text-ink">{c.city}</span>
                          <span className="block text-sm text-ink-muted">
                            {c.address}, {c.area}
                          </span>
                        </span>
                        <ChevronRight className="h-5 w-5 text-ink-faint transition-transform group-hover:translate-x-1" />
                      </button>
                    </li>
                  ))}
                </motion.ul>
              ) : (
                <motion.div
                  key="apps"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="mb-4 text-sm text-ink-muted">
                    {clinic.address}, {clinic.area}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <AppLink href={googleMapsUrl(clinic)} icon="logos:google-maps" label="Google Maps" />
                    <AppLink href={wazeUrl(clinic)} icon="simple-icons:waze" iconColor="#33CCFF" label="Waze" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function AppLink({ href, icon, iconColor, label }: { href: string; icon: string; iconColor?: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-background/60 px-4 py-6 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_12px_28px_-16px_rgba(22,35,31,0.35)]"
    >
      <Icon icon={icon} width={40} height={40} style={iconColor ? { color: iconColor } : undefined} />
      {label}
    </a>
  );
}

function noopSubscribe() {
  return () => {};
}
