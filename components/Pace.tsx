import { delay } from '@/lib/anim';

const REASONS = [
  { n: '01', title: 'Start at your own pace', text: 'Begin with the space, time and budget you have today.' },
  { n: '02', title: 'Make quality a habit', text: 'Learn the process, practise each step and build consistency.' },
  { n: '03', title: 'Keep your people close', text: 'Build a home-based routine around family and everyday life.' },
  { n: '04', title: 'Have someone to call', text: 'Get guidance in Marathi, from choosing a machine to making your first batch.' },
];

export default function Pace() {
  return (
    <section className="section pace" aria-labelledby="pace-title">
      <div className="wrap">
        <div className="pace-copy">
          <h2 className="display d-l" id="pace-title" data-reveal>
            Your home.<br />Your hours.<br />Your next chapter.
          </h2>
          <p className="lead" data-reveal style={delay(150)}>
            An enterprise should make room for your life. Not the other way around.
          </p>
        </div>
        <ol className="reasons">
          {REASONS.map((r, k) => (
            <li className="reason" key={r.n} data-reveal style={delay(k * 120)}>
              <span className="eyebrow">{r.n}</span>
              <div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
