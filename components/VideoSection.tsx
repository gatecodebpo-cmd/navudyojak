import type { ReactNode } from 'react';
import VideoCards from './VideoCards';
import type { Video } from '@/data/content';
import { delay } from '@/lib/anim';

export default function VideoSection({
  id,
  titleId,
  title,
  aside,
  videos,
  className = '',
}: {
  id: string;
  titleId: string;
  title: ReactNode;
  aside: ReactNode;
  videos: Video[];
  className?: string;
}) {
  return (
    <section className={`section ${className}`.trim()} id={id} aria-labelledby={titleId}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2 className="display d-l" id={titleId} data-reveal style={delay(0)}>{title}</h2>
          </div>
          {aside}
        </div>
        <VideoCards videos={videos} />
      </div>
    </section>
  );
}
