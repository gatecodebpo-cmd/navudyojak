'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { machines } from '@/data/machines';
import { delay } from '@/lib/anim';

const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');
const AUTO_MS = 2000;
const pad =(n: number) => String(n).padStart(2, '0');

export default function MachineFinder() {
  const [current, setCurrent] = useState(0);
  const [photo, setPhoto] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const m = machines[current];

  const show = (i: number) => {
    setCurrent((i + machines.length) % machines.length);
    setPhoto(0);
  };

  // Auto-advance every 2s. Pauses while hovered/focused or off-screen; any manual change
  // (which updates `current`) restarts the timer. Skipped for reduced-motion visitors.
  useEffect(() => {
    if (paused || !inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => {
      setCurrent((c) => (c + 1) % machines.length);
      setPhoto(0);
    }, AUTO_MS);
    return () => clearTimeout(t);
  }, [current, paused, inView]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => setInView(en.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Keep the active chip visible by scrolling the chip row only — never the page
  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.children[current] as HTMLElement | undefined;
    if (!row || !chip) return;
    if (chip.offsetLeft < row.scrollLeft || chip.offsetLeft + chip.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: chip.offsetLeft - 16, behavior: 'smooth' });
    }
  }, [current]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (current + (e.key === 'ArrowRight' ? 1 : -1) + machines.length) % machines.length;
    show(next);
    (chipsRef.current?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <section
      className="section finder"
      id="machines"
      aria-labelledby="machines-title"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2 className="display d-l" id="machines-title" data-reveal>
              Your budget.<br />Your beginning.
            </h2>
          </div>
          <p className="lead" data-reveal style={delay(120)}>
            Nine machines, from ₹40,000 — sorted by price, so you can start with what fits your budget.
          </p>
        </div>

        <div className="chips" role="tablist" aria-label="Machines" ref={chipsRef} onKeyDown={onKeyDown} data-reveal style={delay(100)}>
          {machines.map((x, i) => (
            <button
              key={x.id}
              className="chip"
              role="tab"
              id={`chip-${x.id}`}
              aria-controls="feature"
              aria-selected={i === current}
              tabIndex={i === current ? 0 : -1}
              onClick={() => show(i)}
            >
              {x.chip}
            </button>
          ))}
        </div>

        <div className="feature" role="tabpanel" id="feature" aria-live="polite" aria-labelledby={`chip-${m.id}`} data-reveal style={delay(180)}>
          <div className="photo">
            <Image
              key={m.images[photo]}
              className="swap-in"
              src={m.images[photo]}
              alt={m.name}
              fill
              sizes="(max-width: 900px) 100vw, 560px"
            />
            <div className="thumbs">
              {m.images.map((src, k) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`${m.name}, photo ${k + 1}`}
                  aria-current={k === photo}
                  onClick={() => setPhoto(k)}
                >
                  <Image src={src} alt="" fill sizes="56px" />
                </button>
              ))}
            </div>
          </div>

          {/* key remounts the block so the swap animation replays for every machine */}
          <div className="details" key={m.id}>
            <h3 className="display d-m swap-up">{m.headline[0]}<br />{m.headline[1]}</h3>
            <p className="machine-name swap-up" style={delay(60)}>{m.name}</p>
            <p className="desc swap-up" style={delay(120)}>{m.desc}</p>
            <div className="quote swap-up" style={delay(180)}>
              <span className="eyebrow">Starting price</span>
              <span className="display">{rupees(m.price)}</span>
              <span className="small">Prices may change — ask us for today’s price and package.</span>
            </div>
            <div className="tags swap-up" style={delay(240)}>
              {m.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <div className="detail-actions swap-up" style={delay(300)}>
              <a className="btn btn-primary" href="#contact">
                Enquire about this machine <Icon id="i-arrow" className="go" />
              </a>
              <a className="link" href={`https://navudyojak.com/${m.url}`} target="_blank" rel="noopener">
                Full specifications <Icon id="i-external" />
              </a>
            </div>
          </div>
        </div>

        <div className="finder-nav">
          <p className="count">
            <b>{pad(current + 1)}</b> / {pad(machines.length)}
          </p>
          <div>
            <button className="btn btn-primary btn-icon" aria-label="Previous machine" onClick={() => show(current - 1)}>
              <Icon id="i-arrow-left" />
            </button>
            <button className="btn btn-primary btn-icon" aria-label="Next machine" onClick={() => show(current + 1)}>
              <Icon id="i-arrow" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
