// Revelar cada elemento una sola vez. El contenido sigue visible sin JavaScript.
(() => {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      observer.unobserve(el);
      if (!el.matches(':focus-within') && entry.boundingClientRect.bottom > 0) {
        el.classList.add('enter-view');
      }
    }
  }, {threshold: 0, rootMargin:'0px 0px -3% 0px'});
  document.querySelectorAll('.story h2,.story p,.totals li,#redes h3,#redes .network,.choose,.channel-card')
    .forEach(el => seen.observe(el));
})();