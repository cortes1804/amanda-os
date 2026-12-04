/**
 * Observa as seções e informa qual está ativa (a que cruza o centro da tela).
 * @param {HTMLElement[]} sections
 * @param {(id: string) => void} onChange
 */
export function initScrollSpy(sections, onChange) {
  if (!('IntersectionObserver' in window) || sections.length === 0) return;

  let current = null;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target.id !== current) {
          current = entry.target.id;
          onChange(current);
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
  );

  sections.forEach((section) => observer.observe(section));
}
