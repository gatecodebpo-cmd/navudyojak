'use client';

import { useEffect } from 'react';

/**
 * Scroll-reveal controller. Any element with a `data-reveal` attribute fades/slides in
 * the first time it enters the viewport (see styles/animations.css).
 * Nothing is hidden until this runs, so content stays visible without JS or with
 * reduced-motion enabled.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    // Anything already on screen stays put — no flash of hide-then-show
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    });
    document.documentElement.classList.add('reveal-ready');

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    els.filter((el) => !el.classList.contains('is-in')).forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);

  return null;
}
