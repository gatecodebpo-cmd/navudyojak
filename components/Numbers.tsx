import CountUp from './CountUp';
import { figures } from '@/data/content';
import { delay } from '@/lib/anim';

export default function Numbers() {
  return (
    <section className="numbers" aria-label="Our impact in numbers">
      <div className="wrap">
        <div className="figures">
          {figures.map((f, k) => (
            <div className="figure" key={f.title} data-reveal style={delay(k * 120)}>
              <CountUp className="display" value={f.value} prefix={f.prefix} />
              <strong>{f.title}</strong>
              <span>{f.sub}</span>
            </div>
          ))}
        </div>
        <p className="note" data-reveal style={delay(500)}>
          Figures reported by Maharashtra Nav Udyojak Kendra. Income is not assured and depends on effort, costs and local demand.
        </p>
      </div>
    </section>
  );
}
