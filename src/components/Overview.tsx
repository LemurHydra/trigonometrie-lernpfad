import { chapters, quiz, sections } from '../content';
import { useProgress } from '../lib/progress';

function HeroArt() {
  const cx = 118;
  const cy = 168;
  const radius = 84;
  const angle = 40;
  const rad = (angle * Math.PI) / 180;
  const px = cx + radius * Math.cos(rad);
  const py = cy - radius * Math.sin(rad);

  let wave = '';
  for (let i = 0; i <= 120; i += 1) {
    const x = 258 + i * 1.95;
    const y = 168 - 58 * Math.sin(((x - 258) / 236) * Math.PI * 2 * 1.15);
    wave += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `;
  }

  let arc = '';
  for (let i = 0; i <= 20; i += 1) {
    const a = (angle * i) / 20;
    const r = (a * Math.PI) / 180;
    arc += `${i === 0 ? 'M' : 'L'}${(cx + 34 * Math.cos(r)).toFixed(1)} ${(
      cy -
      34 * Math.sin(r)
    ).toFixed(1)} `;
  }

  return (
    <svg viewBox="0 0 520 340" role="img" aria-label="Einheitskreis und Sinuswelle an der Tafel">
      <g className="chalk-grid">
        {[60, 96, 132, 168, 204, 240, 276].map((y) => (
          <line key={`h-${y}`} x1="22" y1={y} x2="498" y2={y} />
        ))}
        {[46, 82, 118, 154, 190, 226, 262, 298, 334, 370, 406, 442, 478].map((x) => (
          <line key={`v-${x}`} x1={x} y1="26" x2={x} y2="310" />
        ))}
      </g>

      {/* Einheitskreis */}
      <circle className="chalk-circle" cx={cx} cy={cy} r={radius} />
      <line className="chalk-axis" x1={cx - radius - 20} y1={cy} x2={cx + radius + 20} y2={cy} />
      <line className="chalk-axis" x1={cx} y1={cy - radius - 20} x2={cx} y2={cy + radius + 20} />

      <path d={arc.trim()} fill="none" stroke="rgba(233,199,102,0.7)" strokeWidth="2" />

      <line className="chalk-radius" x1={cx} y1={cy} x2={px} y2={py} />
      <line className="chalk-cos" x1={cx} y1={cy} x2={px} y2={cy} />
      <line className="chalk-sin" x1={cx} y1={cy} x2={cx} y2={py} />
      <line className="chalk-dash" x1={px} y1={py} x2={px} y2={cy} />
      <line className="chalk-dash" x1={px} y1={py} x2={cx} y2={py} />

      <circle className="chalk-point" cx={px} cy={py} r="4.4" />
      <circle cx={px} cy={py} r="1.7" fill="#14332c" />

      <text x={cx - 4} y={cy - radius - 24} className="chalk-label" textAnchor="start">
        Einheitskreis
      </text>
      <text x={cx + 40} y={cy - 40} className="chalk-label chalk-label--gold">
        φ
      </text>
      <text x={px + 8} y={py - 8} className="chalk-label chalk-label--bright">
        P
      </text>
      <text x={cx + radius * 0.55} y={cy + 16} className="chalk-label chalk-label--gold">
        cos φ
      </text>
      <text
        x={cx - 9}
        y={cy - radius * 0.42}
        className="chalk-label chalk-label--cyan"
        textAnchor="end"
      >
        sin φ
      </text>
      <text x={cx + 10} y={cy + radius + 24} className="chalk-label">
        r = 1
      </text>

      {/* Welle */}
      <line className="chalk-axis" x1="252" y1="168" x2="502" y2="168" />
      <line className="chalk-axis" x1="258" y1="78" x2="258" y2="258" />
      <path className="chalk-wave--dim" d={wave.trim()} />
      <path className="chalk-wave" d={wave.trim()} />
      <line className="chalk-dash" x1="258" y1="110" x2="494" y2="110" />
      <text x="494" y="104" className="chalk-label" textAnchor="end">
        +1
      </text>
      <text x="494" y="182" className="chalk-label" textAnchor="end">
        0°
      </text>
      <text x="494" y="234" className="chalk-label" textAnchor="end">
        −1
      </text>
      <text x="270" y="302" className="chalk-label">
        Der Sinus als Welle über 0° bis 720°
      </text>
      <text x="386" y="92" className="chalk-label chalk-label--gold">
        sin x
      </text>
    </svg>
  );
}

export function Overview() {
  const { answers } = useProgress();
  const totalQuestions = Object.values(quiz).flat().length;
  const solved = Object.values(quiz)
    .flat()
    .filter((question) => answers[question.id]?.correct).length;

  return (
    <>
      <section className="hero" id="start">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span className="kicker-mark" aria-hidden="true" />
              Mathematik · Lernheft
            </p>
            <h1>
              Vom Kreis
              <br />
              zur Welle.
            </h1>
            <p className="hero-lede">
              Trigonometrie als ein zusammenhängender Weg: erst Figuren am Kreis, dann
              jedes beliebige Dreieck, danach der Einheitskreis – und am Ende die
              Funktion, die Schwingungen beschreibt.
            </p>
            <div className="hero-actions">
              <a className="btn btn-chalk" href={`#${sections[0].id}`}>
                Mit Kapitel 1 beginnen
                <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn-ghost" href="#parameter">
                Die Parameter der Welle
              </a>
            </div>
            <p className="hero-foot">
              {chapters.length} Kapitel, {sections.length} Abschnitte, {totalQuestions}{' '}
              Aufgaben. Fortschritt bleibt auf diesem Gerät.
              {solved > 0 ? ` Bereits ${solved} richtig.` : ''}
            </p>
          </div>

          <figure className="hero-figure">
            <HeroArt />
            <figcaption>
              Ein Winkel, ein Punkt, zwei Koordinaten – und daraus die Welle.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="pipeline-strip">
        <div className="wrap">
          <p className="pipeline-title">Der rote Faden dieses Hefts</p>
          <ol className="pipeline">
            {chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <span className="pipe-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="pipe-label">{chapter.title}</span>
                <span className="pipe-sub">{chapter.topics.slice(0, 2).join(', ')}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <article className="chapter">
        <div className="wrap">
          <header className="chapter-head">
            <span className="chapter-num" aria-hidden="true">
              00
            </span>
            <div className="chapter-title">
              <p className="chapter-kicker">Inhalt</p>
              <h2>Vier Kapitel, ein Bogen</h2>
            </div>
          </header>

          <div className="chapter-body">
            <p className="lede">
              Jedes Kapitel baut auf dem vorherigen auf. Du kannst der Reihe nach lesen –
              oder über die Kapitel direkt an die Stelle springen, die du brauchst.
            </p>

            <ol className="toc">
              {chapters.map((chapter) => (
                <li key={chapter.id}>
                  <a href={`#${chapter.sections[0].id}`}>
                    <span className="toc-num" aria-hidden="true">
                      {chapter.number}
                    </span>
                    <div>
                      <h3>{chapter.title}</h3>
                      <p>{chapter.blurb}</p>
                      <p className="toc-topics">{chapter.topics.join(' · ')}</p>
                    </div>
                    <span className="toc-count">
                      {chapter.sections.length} Abschnitte →
                    </span>
                  </a>
                </li>
              ))}
            </ol>

            <div className="overview-tip">
              <strong>So arbeitest du mit dem Heft</strong>
              Erst lesen, dann an der Tafel ziehen, bis der Zusammenhang sichtbar wird.
              Am Ende jedes Abschnitts stehen zwei Aufgaben; die Antworten erscheinen
              sofort. Der Fortschritt zählt oben im Kopf der Seite mit.
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
