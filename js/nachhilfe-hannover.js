/*!
 * Landingpage /pages/nachhilfe-hannover/ – ruhiges Einblenden beim Scrollen.
 * Ohne JavaScript (oder ohne IntersectionObserver) bleibt alles sichtbar.
 * Animiert werden nur opacity und transform (siehe /css/nachhilfe-hannover.css).
 */
(function () {
  'use strict';

  var SELECTOR = '.nh-reveal';
  var VISIBLE_CLASS = 'is-visible';

  if (!('IntersectionObserver' in window)) return;

  var reducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  var elements = document.querySelectorAll(SELECTOR);
  if (!elements.length) return;

  document.body.classList.add('nh-js');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add(VISIBLE_CLASS);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(function (el) { observer.observe(el); });
})();
