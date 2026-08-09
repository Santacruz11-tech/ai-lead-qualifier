"use client";

import {
  AnimatePresence,
  motion,
  type HTMLMotionProps,
} from "motion/react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type Key,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

// useLayoutEffect warns ("does nothing on the server") during SSR; fall back to
// useEffect there since the measurement it drives only matters post-hydration.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type DynamicButtonVariant = "primary" | "secondary";
type DynamicButtonWidth = "auto" | "full";

export interface DynamicButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  /** The current label content. Swaps (crossfade + translateY) whenever `stateKey` changes. */
  children: ReactNode;
  /** Leading/trailing icon, keyed the same way as the label. */
  icon?: ReactNode;
  /** Identifies the current state; drives the crossfade and the width re-measurement. */
  stateKey: Key;
  variant?: DynamicButtonVariant;
  /** "auto" morphs the button's width to fit each state's content; "full" fills its container and never animates width. */
  width?: DynamicButtonWidth;
}

const variantClasses: Record<DynamicButtonVariant, string> = {
  primary: "bg-neutral-950 text-white",
  secondary: "bg-neutral-100 text-neutral-900",
};

const baseClasses =
  "relative inline-flex h-7 items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap rounded-md px-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-70";

const hiddenMeasureStyle: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  visibility: "hidden",
  pointerEvents: "none",
  whiteSpace: "nowrap",
};

const swapTransition = { duration: 0.2, ease: [0.16, 1, 0.3, 1] } as const;
const widthTransition = { duration: 0.35, ease: [0.16, 1, 0.3, 1] } as const;

export function DynamicButton({
  children,
  icon,
  stateKey,
  variant = "primary",
  width = "auto",
  disabled,
  className,
  type = "button",
  ...rest
}: DynamicButtonProps) {
  const reduceMotion = useReducedMotion();
  const measureRef = useRef<HTMLSpanElement | null>(null);
  const [contentWidth, setContentWidth] = useState<number | undefined>(undefined);

  useIsomorphicLayoutEffect(() => {
    if (width !== "auto") return;
    const el = measureRef.current;
    if (!el) return;
    setContentWidth(el.getBoundingClientRect().width);
    // Re-measure only when the state (not the label identity) changes.
  }, [String(stateKey), width]);

  const animateWidth =
    width === "auto" && !reduceMotion && contentWidth !== undefined ? { width: contentWidth } : undefined;

  return (
    <motion.button
      type={type}
      disabled={disabled}
      animate={animateWidth}
      transition={widthTransition}
      className={[baseClasses, variantClasses[variant], width === "full" ? "w-full" : "", className ?? ""]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={stateKey}
          initial={reduceMotion ? undefined : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={swapTransition}
          className="inline-flex items-center"
        >
          {children}
        </motion.span>
      </AnimatePresence>

      {icon && (
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={stateKey}
            initial={reduceMotion ? undefined : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={swapTransition}
            className="inline-flex items-center"
          >
            {icon}
          </motion.span>
        </AnimatePresence>
      )}

      {width === "auto" && (
        <span ref={measureRef} aria-hidden style={hiddenMeasureStyle} className={baseClasses}>
          {children}
          {icon}
        </span>
      )}
    </motion.button>
  );
}
