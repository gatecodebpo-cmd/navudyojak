'use client';

import Image from 'next/image';
import { useState } from 'react';
import Icon from './Icon';
import type { Video } from '@/data/content';
import { delay } from '@/lib/anim';

/** Click-to-play YouTube cards — the iframe only loads after the visitor presses play. */
export default function VideoCards({ videos }: { videos: Video[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <div className="cards">
      {videos.map((v, k) => (
        <article className="card" key={v.id} data-reveal style={delay(k * 140)}>
          <div className="video">
            {playing === v.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" aria-label={`Play video: ${v.title}`} onClick={() => setPlaying(v.id)}>
                <Image src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" fill sizes="(max-width: 900px) 100vw, 400px" />
                <span className="play">
                  <Icon id="i-play" />
                </span>
              </button>
            )}
          </div>
          <h3>{v.title}</h3>
          <p className="small">{v.note}</p>
        </article>
      ))}
    </div>
  );
}
