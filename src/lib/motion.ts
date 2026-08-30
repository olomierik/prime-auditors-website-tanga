/**
 * Shared framer-motion variants.
 *
 * The same fade-up literal was written out roughly fifteen times across the
 * pages. Worse, several used a horizontal offset (`x: 20`), which widens the
 * document before the element scrolls into view and produced a horizontal
 * scrollbar on narrow screens. Entrance movement is vertical for that reason.
 */

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
} as const;

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
} as const;

/** Animate once, when a reasonable part of the element has been reached. */
export const viewportOnce = { once: true, amount: 0.15 } as const;
