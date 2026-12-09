import Image from 'next/image';
import Icon from './Icon';
import { delay } from '@/lib/anim';

const STEPS = [
  { n: '01', title: 'See what you’re choosing', text: 'Understand the machine, the space it needs and the work it can do — before you decide.' },
  { n: '02', title: 'Learn by doing', text: 'Get hands-on training in operating your machine and making a consistent product.' },
  { n: '03', title: 'Make with confidence', text: 'Bring your questions to our team, from your first batch to the next stage of your journey.' },
];

export default function KnowHow() {
  return (
    <section className="section knowhow on-dark" id="learn" aria-labelledby="learn-title">
      <div className="wrap">
        <h2 className="display d-l" id="learn-title" data-reveal>
          You bring the ambition.<br />We bring the know-how.
        </h2>
        <div className="knowhow-row">
          <div className="photo" data-reveal="zoom">
            <Image src="/assets/about.webp" alt="Entrepreneurs with the Nav Udyojak Kendra team" fill sizes="(max-width: 900px) 100vw, 600px" />
          </div>
          <div className="steps">
            {STEPS.map((s, k) => (
              <div className="step" key={s.n} data-reveal="right" style={delay(150 + k * 150)}>
                <span className="n">{s.n}</span>
                <div>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
            <a className="link" href="#videos" data-reveal="right" style={delay(650)}>
              Watch training videos <Icon id="i-arrow" className="go" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
