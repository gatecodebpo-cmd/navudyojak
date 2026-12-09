'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#approach', label: 'Our Approach' },
  { href: '#machines', label: 'Machines' },
  { href: '#stories', label: 'Success Stories' },
  { href: '#videos', label: 'Gallery' },
];

const THRESHOLD = 8; // ignore tiny scroll jitters (px)

/**
 * Transparent over the hero photo, cream afterwards.
 * Scrolling down hides it; scrolling up brings it back.
 */
export default function Header() {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const [transparent, setTransparent] = useState(true);
  const [floating, setFloating] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    const hero = document.querySelector('.hero');
    let lastY = Math.max(0, window.scrollY);
    let isHidden = false;
    let ticking = false;

    const update = () => {
      const y = Math.max(0, window.scrollY); // clamp iOS overscroll bounce
      const dy = y - lastY;
      const pastHeader = y > header.offsetHeight;
      const overHero = !!hero && hero.getBoundingClientRect().bottom > header.offsetHeight;

      if (!pastHeader) isHidden = false; // always visible near the top
      else if (dy > THRESHOLD && !header.contains(document.activeElement)) isHidden = true; // scrolling down
      else if (dy < -THRESHOLD) isHidden = false; // scrolling up

      setTransparent(overHero);
      setHidden(isHidden);
      setFloating(pastHeader && !overHero && !isHidden);
      if (Math.abs(dy) > THRESHOLD) lastY = y;

      // Highlight the section you are in
      const mid = window.innerHeight * 0.45;
      let current = '';
      for (const l of LINKS) {
        const t = document.querySelector(l.href);
        if (!t) continue;
        const r = t.getBoundingClientRect();
        if (r.top < mid && r.bottom > mid) current = l.href;
      }
      setActive(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    const onFocusIn = () => {
      isHidden = false;
      setHidden(false);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    header.addEventListener('focusin', onFocusIn);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      header.removeEventListener('focusin', onFocusIn);
    };
  }, []);

  // Mobile menu: lock page scroll while open; close on Escape or when resized to desktop
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const cls = [
    'site-header',
    transparent && !open && 'is-transparent', // an open menu always gets the solid cream header
    hidden && !open && 'is-hidden',
    (floating || open) && 'is-floating',
    open && 'is-open',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={cls} id="top" ref={ref}>
      <div className="wrap nav">
        <a
          className="brand"
          href="/"
          aria-label="Maharashtra Nav Udyojak Kendra — back to top"
          onClick={(e) => {
            // The header is fixed, so "#top" never scrolls anywhere — scroll the page itself
            e.preventDefault();
            setOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Image src="/assets/logo_transparent.png" alt="" width={101} height={40} priority />
          <span className="brand-name">
            <span>महाराष्ट्र नव उद्योजक केंद्र</span>
            Maharashtra Nav Udyojak Kendra
          </span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} aria-current={active === l.href ? 'true' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary nav-cta" href="#contact">Let’s Talk</a>
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Phone / small-tablet drawer + backdrop (hidden on desktop via CSS) */}
      <div className="menu-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
      <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} aria-current={active === l.href ? 'true' : undefined} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="btn btn-primary" href="#contact" onClick={() => setOpen(false)}>Let’s Talk</a>
      </nav>
    </header>
  );
}
