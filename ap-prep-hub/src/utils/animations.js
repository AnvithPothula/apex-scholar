/**
 * Shared animation variants and constants for Framer Motion.
 * Import these instead of defining inline variants per component.
 */

// Signature easing — fast start, smooth settle (ease-out-expo)
export const easeOutExpo = [0.22, 1, 0.36, 1];

// ── Modal / overlay ───────────────────────────────────────────
export const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

export const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.2, ease: easeOutExpo } },
  exit: { opacity: 0, scale: 0.97, y: 5, transition: { duration: 0.12 } },
};
