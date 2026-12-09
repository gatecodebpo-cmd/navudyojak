import Image from 'next/image';
import Icon from './Icon';
import { delay } from '@/lib/anim';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <Image src="/assets/hero_image.jpeg" alt="" fill priority sizes="100vw" />
      </div>
      <div className="wrap">
        <h1 id="hero-title">
          <span className="anim-rise" style={delay(150)}>Your Home. Your Machine.</span>
          <strong className="anim-rise" style={delay(350)}>Your Income.</strong>
        </h1>
        <div className="hero-bottom">
          <p className="anim-rise" style={delay(600)}>
            India’s most trusted home-based manufacturing machines — with 100% buy-back guarantee, complete training, and 18 years of proven success.
          </p>
          <div className="hero-actions anim-rise" style={delay(800)}>
            <a className="btn btn-accent" href="#machines">
              Explore Machines <Icon id="i-arrow" className="go" />
            </a>
            <a className="btn btn-outline-light" href="#stories">
              <Icon id="i-play" />Watch Success Stories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
