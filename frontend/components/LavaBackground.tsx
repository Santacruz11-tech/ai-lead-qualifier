"use client";

import type { CSSProperties } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Page-wide "lava lamp" layer: slow aqua blobs plus a few rising particles,
// fixed behind every section. Invisible over the hero and fades in once the
// visitor starts scrolling. All motion is CSS keyframes (see globals.css) so
// it runs on the compositor and costs nothing on the main thread.

const BLOBS: { size: number; top: string; left: string; color: string; dx: string; dy: string; duration: number }[] = [
  { size: 520, top: "8%", left: "-8%", color: "#5EEAD4", dx: "18vw", dy: "22vh", duration: 46 },
  { size: 440, top: "52%", left: "68%", color: "#2DD4BF", dx: "-20vw", dy: "-18vh", duration: 58 },
  { size: 380, top: "68%", left: "6%", color: "#99F6E4", dx: "14vw", dy: "-26vh", duration: 52 },
  { size: 340, top: "-6%", left: "62%", color: "#14B8A6", dx: "-12vw", dy: "28vh", duration: 64 },
];

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  size: 6 + ((i * 7) % 12),
  duration: 38 + ((i * 13) % 30),
  delay: -((i * 9) % 40),
}));

export default function LavaBackground() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 120, 500], [0, 0.5, 1]);

  if (reduce) return null;

  return (
    <motion.div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" style={{ opacity }}>
      <div className="absolute inset-0" style={{ filter: "blur(70px)" }}>
        {BLOBS.map((b, i) => (
          <span
            key={i}
            className="lava-blob absolute"
            style={
              {
                width: b.size,
                height: b.size,
                top: b.top,
                left: b.left,
                backgroundColor: b.color,
                "--dx": b.dx,
                "--dy": b.dy,
                animationDuration: `${b.duration}s`,
                animationDelay: `${-i * 7}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="lava-particle absolute bottom-0 rounded-full bg-[#2DD4BF]"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </motion.div>
  );
}
