/**
 * Animações de entrada: elementos com a classe .reveal recebem .is-visible
 * quando entram na viewport. Sem suporte a IntersectionObserver, tudo aparece.
 */
export function initReveal(root = document) {
  const targets = [...root.querySelectorAll('.reveal')];

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  targets.forEach((el) => observer.observe(el));
}
