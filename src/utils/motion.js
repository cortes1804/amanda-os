const query = window.matchMedia('(prefers-reduced-motion: reduce)');

export const prefersReducedMotion = () => query.matches;

export const scrollBehavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');
