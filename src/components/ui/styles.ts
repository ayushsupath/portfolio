export const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-neon';

/** Layout and typography shared by the large call-to-action buttons (same as the Hero CTAs). */
export const ctaBase =
  'inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-widest transition-transform hover:scale-105';

/** Solid lime variant. Combine with ctaBase (or a compact base) and focusRing. */
export const ctaSolid = 'bg-lime-neon text-black';

/** Outline variant. Combine with ctaBase (or a compact base) and focusRing. */
export const ctaOutline = 'border border-white/20 text-white transition-colors hover:border-lime-neon hover:text-lime-neon';
