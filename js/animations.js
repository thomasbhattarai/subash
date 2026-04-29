/* ============================================================
   animations.js — Scroll-triggered Reveal Animations
   ============================================================ */

(function () {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings that enter at the same time
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealEls.forEach((el) => observer.observe(el));
})();