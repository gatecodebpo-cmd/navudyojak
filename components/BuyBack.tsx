import Icon from './Icon';
import { delay } from '@/lib/anim';

const FAQ = [
  {
    q: 'How does the buy-back guarantee work?',
    a: 'After training, you make products on your machine. Products that meet the agreed quality can be sold back to us under the written terms you receive before you buy.',
  },
  {
    q: 'Which products are eligible?',
    a: 'Eligibility and terms can differ by machine. Tell us which machine you are considering and we will explain what is covered.',
  },
  {
    q: 'What should I know before I begin?',
    a: 'Read the written buy-back terms, understand the quality standard for your product, and ask us anything — in Marathi if you prefer. You can also visit our Kolhapur, Pune or Chhatrapati Sambhaji Nagar office.',
  },
];

export default function BuyBack() {
  return (
    <section className="section buyback" id="buyback" aria-labelledby="bb-title">
      <div className="wrap">
        <div className="bb-left">
          <p className="display bb-big" aria-hidden="true" data-reveal="zoom">100%</p>
          <h2 className="display d-m" id="bb-title" data-reveal style={delay(150)}>
            Buy-Back<br />Guarantee
          </h2>
          <p className="small" data-reveal style={delay(250)}>
            Subject to agreed product quality, eligibility and the written buy-back terms you receive before you buy.
          </p>
        </div>
        <div className="bb-right">
          <h3 className="display d-m" data-reveal style={delay(100)}>
            A considered step.<br />A little more confidence.
          </h3>
          <p data-reveal style={delay(200)}>
            Know what happens after you make your products. Talk through our buy-back support before choosing your machine.
          </p>
          <div className="faq" data-reveal style={delay(300)}>
            {FAQ.map((f) => (
              <details name="faq" key={f.q}>
                <summary>
                  {f.q} <Icon id="i-plus" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <a className="btn btn-primary" href="#contact" data-reveal style={delay(400)}>
            Let’s talk through the details <Icon id="i-arrow" className="go" />
          </a>
        </div>
      </div>
    </section>
  );
}
