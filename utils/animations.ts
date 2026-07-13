import type { Variants } from "framer-motion";

/** easeOutQuad — the reference's primary micro-interaction curve */
export const EASE_OUT_QUAD = [0.25, 0.46, 0.45, 0.94] as const;
/** back-out — used for hover lift / press on the reference */
export const EASE_BACK_OUT = [0.175, 0.885, 0.32, 1.275] as const;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: EASE_OUT_QUAD } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_OUT_QUAD },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: EASE_OUT_QUAD },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
