import Icon from './Icon';
import { delay } from '@/lib/anim';

/* Every claim below comes from navudyojak.com (home page + warranty page). */
const TRUST = [
  { icon: 'i-refresh', text: '100% Buy-Back Guarantee' },
  { icon: 'i-book', text: 'Complete hands-on training' },
  { icon: 'i-shield', text: '12-month warranty, up to 24' },
  { icon: 'i-phone', text: '24/7 technical support' },
  { icon: 'i-pin', text: 'Kolhapur · Pune · Chhatrapati Sambhaji Nagar' },
  { icon: 'i-star', text: '4.8/5 customer rating' },
];

export default function Contact() {
  return (
    <section className="cta" id="contact" aria-labelledby="contact-title">
      <div className="cta-banner">
        <div className="wrap cta-inner">
          <p className="cta-rating" data-reveal>
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => <Icon key={i} id="i-star" />)}
            </span>
            Rated 4.8/5 by our customers
          </p>
          <h2 className="cta-title" id="contact-title" data-reveal style={delay(100)}>
            The next story<br />could be yours.
          </h2>
          <p className="cta-sub" data-reveal style={delay(200)}>
            Tell us what you have in mind. We’ll help you understand your options, your machine and your next step.
          </p>
          <div className="cta-actions" data-reveal style={delay(300)}>
            <a className="btn btn-cta" href="tel:+917421070809">
              <Icon id="i-phone" />Call our team
            </a>
            <a className="btn btn-outline-light" href="mailto:info@navudyojak.com">
              <Icon id="i-mail" />Email us
            </a>
          </div>
          <p className="cta-lines" data-reveal style={delay(400)}>
            <span className="deva">Prefer Marathi? आम्ही तुमच्यासोबत आहोत.</span>
          </p>
        </div>
      </div>

      {/* Scrolling trust strip — the list is rendered twice so the loop is seamless */}
      <div className="trust" aria-label="Why customers trust us">
        <div className="trust-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="trust-list" aria-hidden={copy === 1 || undefined}>
              {TRUST.map((t) => (
                <li key={t.text}>
                  <Icon id={t.icon} />
                  {t.text}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
