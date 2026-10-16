import { Icon } from "@iconify/react";
import { Star } from "lucide-react";
import FadeInSection from "./fade-in-section";

// Sample Google-profile style reviews for the portfolio demo clinic.
const REVIEWS = [
  { author: "Jessica M.", city: "Miami", rating: 5, text: "Woke up with a cracked molar and they saw me the same afternoon. Painless, fast, and the front desk called me back within minutes." },
  { author: "Daniel R.", city: "New York", rating: 5, text: "Best cleaning I've had in years. The hygienist explained everything and nobody tried to upsell me." },
  { author: "Priya K.", city: "Boston", rating: 5, text: "My 6-year-old actually asked when we're going back. The pediatric team is incredibly patient." },
  { author: "Carlos V.", city: "Miami", rating: 4, text: "Whitening results look natural and the office is spotless. A short wait on a Saturday, but worth it." },
  { author: "Emily T.", city: "New York", rating: 5, text: "Filled out the online form at 9pm, got a call first thing next morning. Easiest booking ever." },
  { author: "Marcus L.", city: "Boston", rating: 5, text: "Veneers came out exactly like the preview they showed me. Clear pricing up front, no surprises." },
  { author: "Sofia A.", city: "Miami", rating: 5, text: "Very anxious patient here — they went slow, checked in constantly, and made it genuinely easy." },
];

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto mb-12 max-w-xl px-4 text-center">
        <FadeInSection>
          <h2 className="text-balance text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            What Our Patients Say
          </h2>
        </FadeInSection>
        <FadeInSection delay={0.1}>
          <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-2 shadow-sm">
            <Icon icon="logos:google-icon" width={18} height={18} />
            <span className="text-sm font-semibold text-ink">4.9</span>
            <Stars rating={5} />
            <span className="text-sm text-ink-muted">· 320+ Google reviews</span>
          </div>
        </FadeInSection>
      </div>

      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-[reviews-marquee_45s_linear_infinite] gap-5 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...REVIEWS, ...REVIEWS].map((review, i) => (
            <article
              key={`${review.author}-${i}`}
              aria-hidden={i >= REVIEWS.length}
              className="flex w-80 shrink-0 flex-col rounded-3xl border border-border bg-surface p-6 shadow-[0_1px_2px_rgba(22,35,31,0.04),0_12px_32px_-20px_rgba(22,35,31,0.2)] sm:w-96"
            >
              <div className="flex items-center justify-between">
                <Stars rating={review.rating} />
                <Icon icon="logos:google-icon" width={18} height={18} />
              </div>
              <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-muted">&ldquo;{review.text}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                  {review.author[0]}
                </span>
                <p className="text-sm font-semibold text-ink">
                  {review.author}
                  <span className="font-normal text-ink-faint"> · {review.city} · Google</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5 text-[#F5A623]" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4" fill={i < rating ? "currentColor" : "none"} strokeWidth={1.6} />
      ))}
    </span>
  );
}
