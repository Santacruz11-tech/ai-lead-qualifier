"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useSyncExternalStore, type RefObject } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

const DESKTOP_QUERY = "(min-width: 768px)";

function subscribeToDesktopQuery(callback: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

// useSyncExternalStore (not useState+useEffect) keeps the server snapshot
// (false) aligned with the first client render, avoiding a hydration
// mismatch from reading matchMedia synchronously.
function useIsDesktop() {
  return useSyncExternalStore(
    subscribeToDesktopQuery,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false
  );
}

type BlobSpec = {
  color: string;
  baseOpacity: number;
  size: number;
  style: React.CSSProperties;
  y: MotionValue<number> | undefined;
  breatheX: number;
  breatheY: number;
  duration: number;
};

function Blob({ color, baseOpacity, size, style, y, breatheX, breatheY, duration, reduceMotion }: BlobSpec & { reduceMotion: boolean }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{ width: size, height: size, y, ...style }}
    >
      <motion.div
        className="h-full w-full rounded-full"
        style={{ backgroundColor: color, opacity: baseOpacity, willChange: "transform" }}
        animate={
          reduceMotion
            ? undefined
            : { x: [0, breatheX, 0], y: [0, breatheY, 0] }
        }
        transition={{ duration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      />
    </motion.div>
  );
}

export default function HeroBackground({
  scrollTarget,
}: {
  scrollTarget: RefObject<HTMLElement | null>;
}) {
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({
    target: scrollTarget,
    offset: ["start start", "end -20%"],
  });

  const containerOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.4, 0.15]);
  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const blob3Y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const blurPx = isDesktop ? 80 : 60;
  const opacityScale = isDesktop ? 1 : 0.6;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
        ...(reduceMotion ? undefined : { opacity: containerOpacity }),
      }}
    >
      <div className="absolute inset-0" style={{ filter: `blur(${blurPx}px)` }}>
        <Blob
          color="#0D9488"
          baseOpacity={0.35 * opacityScale}
          size={650}
          style={{ top: "-45%", left: "-32%" }}
          y={reduceMotion ? undefined : blob1Y}
          breatheX={16}
          breatheY={-12}
          duration={34}
          reduceMotion={reduceMotion}
        />
        <Blob
          color="#14B8A6"
          baseOpacity={0.3 * opacityScale}
          size={700}
          style={{ bottom: "-50%", right: "-36%" }}
          y={reduceMotion ? undefined : blob2Y}
          breatheX={-18}
          breatheY={14}
          duration={38}
          reduceMotion={reduceMotion}
        />
        <Blob
          color="#10B981"
          baseOpacity={0.2 * opacityScale}
          size={600}
          style={{ top: "50%", left: "50%", marginTop: -300, marginLeft: -300 }}
          y={reduceMotion ? undefined : blob3Y}
          breatheX={12}
          breatheY={16}
          duration={30}
          reduceMotion={reduceMotion}
        />
      </div>
    </motion.div>
  );
}
