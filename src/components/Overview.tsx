import { chapters, quiz, sections } from '../content';
import { useProgress } from '../lib/progress';

function HeroArt() {
  let wave = '';
  for (let i = 0; i <= 120; i += 1) {
    const x = 252 + i * 2;
    const y = 168 - 58 * Math.sin(((x - 252) / 236) * Math.PI * 2 * 1.25);
    wave += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `;
  }

  const circleX = 118;
  const circleY = 158;
  const radius = 82;
  const angle = 38;
  const rad = (angle * Math.PI) / 180;
  const px = circleX + radius * Math.cos(rad);
  const py = circleY - radius * Math.sin(rad);

  return (
    <svg viewBox="0 0 520 340" role="img" aria-label="Einheitskreis und Sinuswelle">
      <rect x="8" y="12" width="504" height="316" rx="24" fill="#fffdf8" stroke="#ded8c8" />
      <g opacity="0.55">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line
            key={i}
            x1={40 + i * 72}
            y1={44}
            x2={40 + i * 72}
            y2={300}
            stroke="#eee8d9"
            strokeWidth={1}
          />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line
            key={`h-${i}`}
            x1={30}
            y1={56 + i * 48}
            x2={492}
            y2={56 + i * 48}
            stroke="#eee8d9"
            strokeWidth={1}
          />
        ))}
      </g>

      {/* Einheitskreis */}
      <circle cx={circleX} cy={circleY} r={radius} fill="rgba(255,255,255,0.7)" stroke="#3a4945" strokeWidth={1.6} />
      <line x1={circleX - radius - 18} y1={circleY} x2={circleX + radius + 16} y2={circleY} stroke="#c7c0ab" strokeWidth={1} />
      <line x1={circleX} y1={circleY - radius - 16} x2={circleX} y2={circleY + radius + 16} stroke="#c7c0ab" strokeWidth={1} />
      <line x1={circleX} y1={circleY} x2={px} y2={py} stroke="#0f766e" strokeWidth={2.2} />
      <line x1={circleX} y1={circleY} x2={px} y2={circleY} stroke="#b45309" strokeWidth={5} strokeLinecap="round" />
      <line x1={circleX} y1={circleY} x2={circleX} y2={py} stroke="#6d28d9" strokeWidth={5} strokeLinecap="round" />
      <line x1={px} y1={py} x2={px} y2={circleY} stroke="#9d9682" strokeWidth={1} strokeDasharray="4 4" />
      <line x1={px} y1={py} x2={circleX} y2={py} stroke="#9d9682" strokeWidth={1} strokeDasharray="4 4" />
      <circle cx={px} cy={py} r={5} fill="#0f766e" />
      <circle cx={px} cy={py} r={2} fill="#fff" />
      <text x={circleX + 10} y={circleY - radius + 6} fill="#6d7a74" fontSize="10" fontFamily="monospace">
        r = 1
      </text>
      <text x={px + 9} y={py - 8} fill="#142220" fontSize="11" fontFamily="monospace">
        P
      </text>
      <text x={circleX + 18} y={circleY - 16} fill="#0f766e" fontSize="14" fontFamily="monospace">
        φ
      </text>
      <text x={circleX - 6} y={circleY + radius + 34} fill="#6d7a74" fontSize="10" fontFamily="monospace" textAnchor="middle">
        Kreis
      </text>

      {/* Sinuswelle */}
      <line x1={252} y1={168} x2={492} y2={168} stroke="#c7c0ab" strokeWidth={1} />
      <line x1={252} y1={80} x2={252} y2={256} stroke="#c7c0ab" strokeWidth={1} />
      <path d={wave.trim()} fill="none" stroke="#0f766e" strokeWidth={2.6} strokeLinecap="round" />
      <path
        d="M 252 110 C 268 110, 276 92, 296 92 C 316 92, 324 110, 340 110"
        fill="none"
        stroke="#b45309"
        strokeWidth={1.6}
        strokeDasharray="4 4"
        opacity={0.8}
      />
      <line x1={252} y1={226} x2={488} y2={226} stroke="#e0a878" strokeWidth={1.4} strokeDasharray="4 4" />
      <text x={256} y={242} fill="#b45309" fontSize="9.5" fontFamily="monospace">
        Amplitude
      </text>
      <text x={372} y={320} fill="#6d7a74" fontSize="10" fontFamily="monospace" textAnchor="middle">
        Welle
      </text>
      <text x={488} y={160} fill="#6d7a74" fontSize="10" fontFamily="monospace" textAnchor="end">
        360°
      </text>
      <text x={252} y={160} fill="#6d7a74" fontSize="10" fontFamily="monospace">
        0°
      </text>
      <text x={400} y={104} fill="#0f766e" fontSize="11" fontFamily="monospace">
        sin φ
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
      <section className="hero">
        <div>
          <div className="hero__eyebrow">Mathematik · Lernpfad</div>
          <h1>
            Trigonometrie:
            <br />
            <em>vom Kreis</em> zur Welle.
          </h1>
          <p className="hero__lede">
            Winkel, Dreiecke und schwingende Funktionen – Schritt für Schritt
            aufgebaut. Vom ersten Berührpunkt am Kreis bis zur allgemeinen
            Sinusfunktion mit allen Parametern.
          </p>
          <div className="hero__actions">
            <a className="btn" href={`#${sections[0].id}`}>
              Loslegen mit Kapitel 1
              <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn--ghost" href="#parameter">
              Direkt zu den Parametern
            </a>
          </div>
          <div className="hero__meta" style={{ marginTop: 18 }}>
            <span className="pill">4 Kapitel</span>
            <span className="pill">{sections.length} Abschnitte</span>
            <span className="pill">{totalQuestions} Aufgaben</span>
            <span className="pill">Interaktive Figuren</span>
            {solved > 0 && (
              <span className="pill">
                {solved} / {totalQuestions} richtig
              </span>
            )}
          </div>
        </div>
        <div className="hero__art">
          <HeroArt />
        </div>
      </section>

      <div className="sec-head" style={{ marginBottom: 4 }}>
        <span className="eyebrow">Der rote Faden</span>
        <h1 style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.3rem)', marginBottom: 8 }}>
          Vier Kapitel, ein Bogen
        </h1>
        <p className="lede">
          Zuerst rechnest du an Figuren, dann an beliebigen Dreiecken, danach am
          Einheitskreis – und am Ende stehen die Wellenfunktionen. Jedes Kapitel
          baut auf dem vorherigen auf.
        </p>
      </div>

      <div className="roadmap">
        {chapters.map((chapter) => (
          <a
            className="chapter-card"
            key={chapter.id}
            href={`#${chapter.sections[0].id}`}
          >
            <span className="chapter-card__num">Kapitel {chapter.number}</span>
            <h3>{chapter.title}</h3>
            <p>{chapter.blurb}</p>
            <ul className="chapter-card__list">
              {chapter.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <span className="chapter-card__num" style={{ marginTop: 8 }}>
              {chapter.sections.length} Abschnitte →
            </span>
          </a>
        ))}
      </div>

      <div className="overview-note">
        <div className="step">
          <span className="step__num">01 · LESEN</span>
          <h4>Verstehen</h4>
          <p>Kurze Erklärungen, Formeln und durchgerechnete Beispiele – ohne Umwege.</p>
        </div>
        <div className="step">
          <span className="step__num">02 · AUSPROBIEREN</span>
          <h4>Sehen</h4>
          <p>Regler ziehen und beobachten, wie sich Winkel, Seiten und Wellen verändern.</p>
        </div>
        <div className="step">
          <span className="step__num">03 · TESTEN</span>
          <h4>Prüfen</h4>
          <p>Zwei Aufgaben pro Abschnitt mit sofortigem Feedback. Der Fortschritt bleibt gespeichert.</p>
        </div>
      </div>

      <p className="hint" style={{ marginTop: 26 }}>
        Tipp: Alles ist interaktiv. Die blauen Regler verändern die Figuren, die
        Werte darunter rechnen sofort mit.
      </p>
    </>
  );
}
