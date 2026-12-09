'use client';

import Image from 'next/image';
import { useState } from 'react';
import Icon from './Icon';
import { awards } from '@/data/content';
import { delay } from '@/lib/anim';

const CHECKS = [
  'Home-based manufacturing',
  'Practical skill development',
  'Women-led enterprise',
  'Local employment opportunities',
];

export default function Recognition() {
  const [i, setI] = useState(0);

  return (
    <section className="recognition" id="approach" aria-labelledby="recog-title">
      <div className="wrap">
        <div className="recog-media" data-reveal="left">
          <div className="photo">
            <Image
              key={awards[i]}
              className="swap-in"
              src={awards[i]}
              alt="Receiving the Maharashtra Lokshahi Samwad Award on stage"
              fill
              sizes="(max-width: 900px) 100vw, 600px"
              style={{ objectPosition: i < 2 ? 'center' : 'center 25%' }}
            />
          </div>
          <div className="recog-thumbs" aria-label="More award photos">
            {awards.map((src, k) => (
              <button
                key={src}
                type="button"
                aria-label={`Award photo ${k + 1}`}
                aria-current={k === i}
                onClick={() => setI(k)}
              >
                <Image src={src} alt="" fill sizes="96px" />
              </button>
            ))}
          </div>
        </div>

        <div className="recog-copy">
          <h2 className="display d-l" id="recog-title" data-reveal>
            Real people.<br />Recognised work.
          </h2>
          <p className="lead" data-reveal style={delay(100)}>
            Supporting Maharashtra’s first-time entrepreneurs, one practical beginning at a time.
          </p>
          <div className="award" data-reveal style={delay(200)}>
            <strong>Maharashtra Lokshahi Samwad Award</strong>
            <span className="small">Presented by Chief Minister Eknath Shinde</span>
          </div>
          <ul className="checks">
            {CHECKS.map((c, k) => (
              <li key={c} data-reveal style={delay(300 + k * 90)}>
                <Icon id="i-check" />{c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
