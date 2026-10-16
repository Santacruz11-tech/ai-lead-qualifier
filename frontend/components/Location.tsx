"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Icon } from "@iconify/react";
import { Clock, MapPin, Phone } from "lucide-react";
import { CLINICS, googleMapsUrl, mapEmbedUrl, wazeUrl } from "@/lib/clinics";
import FadeInSection from "./fade-in-section";

export default function Location() {
  const [active, setActive] = useState(0);
  const clinic = CLINICS[active];

  return (
    <section id="location" className="scroll-mt-24 px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <FadeInSection className="mb-12 text-center">
          <h2 className="text-balance text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            Location &amp; Hours
          </h2>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <div role="tablist" aria-label="Clinic location" className="mx-auto mb-6 flex w-fit gap-1 rounded-full border border-border bg-surface p-1 shadow-sm">
            {CLINICS.map((c, i) => (
              <button
                key={c.city}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
                  i === active ? "text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {i === active && (
                  <motion.span
                    layoutId="location-tab"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{c.city}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10">
            <div className="overflow-hidden rounded-3xl border border-border shadow-[0_12px_32px_-18px_rgba(22,35,31,0.3)]">
              <iframe
                key={clinic.city}
                src={mapEmbedUrl(clinic)}
                title={`Map of our ${clinic.city} clinic`}
                className="h-72 w-full md:h-full md:min-h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-col justify-center gap-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-lg font-semibold text-ink">{clinic.address}</p>
                  <p className="text-ink-muted">{clinic.area}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-ink-muted">
                  {clinic.hours.map((row) => (
                    <div key={row.days} className="contents">
                      <dt className="font-medium text-ink">{row.days}</dt>
                      <dd>{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a href={clinic.phoneHref} className="flex items-center gap-3 text-ink-muted transition-colors hover:text-accent">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                {clinic.phoneDisplay}
              </a>

              <div className="flex flex-wrap gap-3">
                <a
                  href={googleMapsUrl(clinic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
                >
                  <Icon icon="logos:google-maps" width={16} height={16} />
                  Google Maps
                </a>
                <a
                  href={wazeUrl(clinic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
                >
                  <Icon icon="simple-icons:waze" width={16} height={16} style={{ color: "#33CCFF" }} />
                  Waze
                </a>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
