import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { chapters, chapterOf, quiz, sections } from './content';
import { ProgressProvider, useProgress } from './lib/progress';
import { Inline } from './components/Prose';
import { Quiz } from './components/Quiz';
import { Overview } from './components/Overview';
import { BogenSection, GeradenSection, VieleckeSection } from './sections/Kreise';
import {
  FlaechenSection,
  KosinussatzSection,
  SinussatzSection,
  SSWSection,
} from './sections/Dreiecke';
import { BogenmassSection, EinheitskreisSection } from './sections/Einheitskreis';
import { ParameterSection, WellenSection } from './sections/Wellen';

const RENDERERS: Record<string, () => ReactElement> = {
  geraden: GeradenSection,
  'bogen-sehne': BogenSection,
  vielecke: VieleckeSection,
  sinussatz: SinussatzSection,
  ssw: SSWSection,
  kosinussatz: KosinussatzSection,
  'flaeche-vierecke': FlaechenSection,
  einheitskreis: EinheitskreisSection,
  bogenmass: BogenmassSection,
  wellen: WellenSection,
  parameter: ParameterSection,
};

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="12" r="7" stroke="currentColor" strokeWidth="1.4" />
      <line x1="9" y1="12" x2="24" y2="12" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M16 12c2.6 0 2.6-6 5.2-6s2.6 6 5.2 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="9" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function AppShell() {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#/, '') || 'start');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { answers, reset } = useProgress();

  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash.replace(/^#/, '') || 'start');
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [route]);

  const current = sections.find((section) => section.id === route) ?? null;
  const chapter = current ? chapterOf(current) : null;
  const currentIndex = current ? sections.indexOf(current) : -1;
  const previous = currentIndex > 0 ? sections[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null;
  const questions = current ? (quiz[current.id] ?? []) : [];

  const totalQuestions = useMemo(
    () => Object.values(quiz).reduce((sum, list) => sum + list.length, 0),
    [],
  );
  const solved = useMemo(
    () =>
      Object.values(quiz)
        .flat()
        .filter((question) => answers[question.id]?.correct).length,
    [answers],
  );
  const percent = totalQuestions === 0 ? 0 : Math.round((solved / totalQuestions) * 100);

  useEffect(() => {
    document.title = current
      ? `${current.title} – Trigonometrie`
      : 'Trigonometrie – Vom Kreis zur Welle';
  }, [current]);

  const SectionContent = current ? RENDERERS[current.id] : null;

  const handleReset = () => {
    if (window.confirm('Allen gespeicherten Fortschritt zurücksetzen?')) {
      reset();
    }
  };

  const scrollToQuiz = () => {
    document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="scroll-line" aria-hidden="true">
        <span style={{ width: `${scrollProgress}%` }} />
      </div>

      <header className="masthead">
        <div className="wrap masthead-inner">
          <a className="brand" href="#start" onClick={closeMenu}>
            <BrandMark />
            <span>Trigonometrie</span>
          </a>

          <nav className="nav" aria-label="Abschnitte">
            <a
              href="#start"
              className={!current ? 'is-active' : undefined}
              aria-current={!current ? 'page' : undefined}
            >
              Start
            </a>
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={current?.id === section.id ? 'is-active' : undefined}
                aria-current={current?.id === section.id ? 'page' : undefined}
              >
                {section.title}
              </a>
            ))}
          </nav>

          {current && questions.length > 0 ? (
            <button type="button" className="nav-cta" onClick={scrollToQuiz}>
              Aufgaben
            </button>
          ) : (
            <a className="nav-cta" href={`#${sections[0].id}`} onClick={closeMenu}>
              Loslegen
            </a>
          )}

          <div className="mast-progress">
            <span>
              {solved}/{totalQuestions}
            </span>
            <span className="mast-progress__bar" aria-hidden="true">
              <i style={{ width: `${percent}%` }} />
            </span>
          </div>

          <button
            type="button"
            className="chapter-menu"
            aria-expanded={menuOpen}
            aria-controls="chapter-menu-panel"
            onClick={() => setMenuOpen((value) => !value)}
          >
            Kapitel
          </button>
        </div>

        {menuOpen && (
          <div className="chapter-menu-panel" id="chapter-menu-panel">
            <div className="wrap">
              <div className="menu-group">
                <p>Start</p>
                <a
                  href="#start"
                  className={!current ? 'is-active' : undefined}
                  onClick={closeMenu}
                >
                  Der rote Faden
                </a>
              </div>
              {chapters.map((item) => (
                <div className="menu-group" key={item.id}>
                  <p>
                    {item.number.padStart(2, '0')} · {item.title}
                  </p>
                  {item.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={current?.id === section.id ? 'is-active' : undefined}
                      onClick={closeMenu}
                    >
                      {section.title}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {current && chapter && SectionContent ? (
          <article className="chapter">
            <div className="wrap">
              <header className="chapter-head">
                <span className="chapter-num" aria-hidden="true">
                  {chapter.number.padStart(2, '0')}
                </span>
                <div className="chapter-title">
                  <p className="chapter-kicker">
                    Kapitel {chapter.number} · {chapter.title}
                  </p>
                  <h1>{current.title}</h1>
                </div>
              </header>

              <div className="chapter-body">
                <p className="lede">
                  <Inline text={current.lede} />
                </p>

                <SectionContent />

                {questions.length > 0 && <Quiz questions={questions} />}

                <nav className="pager" aria-label="Abschnitt wechseln">
                  {previous ? (
                    <a className="pager__link" href={`#${previous.id}`}>
                      <span className="pager__dir">← Zurück</span>
                      <span className="pager__title">{previous.title}</span>
                    </a>
                  ) : (
                    <a className="pager__link" href="#start">
                      <span className="pager__dir">← Zurück</span>
                      <span className="pager__title">Der rote Faden</span>
                    </a>
                  )}
                  {next ? (
                    <a className="pager__link pager__link--next" href={`#${next.id}`}>
                      <span className="pager__dir">Weiter →</span>
                      <span className="pager__title">{next.title}</span>
                    </a>
                  ) : (
                    <span className="pager__ghost" />
                  )}
                </nav>
              </div>
            </div>
          </article>
        ) : (
          <Overview />
        )}
      </main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-brand">Trigonometrie</p>
            <p className="footer-note">
              Ein Lernheft vom Kreis bis zur Welle. Der Fortschritt bleibt lokal in deinem
              Browser, ohne Konto.
            </p>
          </div>
          <div className="footer-side">
            <p className="footer-meta">
              {solved} von {totalQuestions} Aufgaben richtig
            </p>
            {solved > 0 && (
              <button type="button" className="footer-top" onClick={handleReset}>
                Fortschritt zurücksetzen
              </button>
            )}
            <a className="footer-top" href="#start">
              Nach oben ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  );
}
