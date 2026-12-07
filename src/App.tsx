import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { chapters, quiz, sections } from './content';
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('');
  const [activeChapterId, setActiveChapterId] = useState('');
  const { answers, reset } = useProgress();

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);

      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= 160) current = section.id;
      }
      setActiveId(current);

      let currentChapter = '';
      for (const chapter of chapters) {
        const element = document.getElementById(`kapitel-${chapter.id}`);
        if (element && element.getBoundingClientRect().top <= 160) currentChapter = chapter.id;
      }
      setActiveChapterId(currentChapter);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => setMenuOpen(false);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const id = window.location.hash.replace(/^#/, '');
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    requestAnimationFrame(() => target.scrollIntoView());
  }, []);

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

  const handleReset = () => {
    if (window.confirm('Allen gespeicherten Fortschritt zurücksetzen?')) {
      reset();
    }
  };

  const scrollToExercises = () => {
    const target =
      (activeId ? document.getElementById(`quiz-${activeId}`) : null) ??
      document.getElementById(`quiz-${sections[0].id}`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const closeMenu = () => setMenuOpen(false);
  const activeChapter = chapters.find((chapter) => chapter.id === activeChapterId);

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

          <nav className="nav" aria-label="Kapitel">
            <a href="#start" className={activeId ? undefined : 'is-active'}>
              Start
            </a>
            {chapters.map((chapter) => (
              <a
                key={chapter.id}
                href={`#kapitel-${chapter.id}`}
                className={activeChapter?.id === chapter.id ? 'is-active' : undefined}
                aria-current={activeChapter?.id === chapter.id ? 'true' : undefined}
              >
                {chapter.title}
              </a>
            ))}
          </nav>

          <button type="button" className="nav-cta" onClick={scrollToExercises}>
            Aufgaben
          </button>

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
                  className={activeId ? undefined : 'is-active'}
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
                      className={activeId === section.id ? 'is-active' : undefined}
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
        <Overview />

        {chapters.map((chapter) => (
          <section
            className="chapter-group"
            id={`kapitel-${chapter.id}`}
            key={chapter.id}
            aria-labelledby={`kapitel-${chapter.id}-titel`}
          >
            <div className="wrap">
              <header className="chapter-head chapter-band">
                <span className="chapter-num" aria-hidden="true">
                  {chapter.number.padStart(2, '0')}
                </span>
                <div className="chapter-title">
                  <p className="chapter-kicker">Kapitel {chapter.number}</p>
                  <h2 id={`kapitel-${chapter.id}-titel`}>{chapter.title}</h2>
                  <p className="chapter-blurb">{chapter.blurb}</p>
                  <p className="chapter-topics">{chapter.topics.join(' · ')}</p>
                </div>
              </header>
            </div>

            {chapter.sections.map((section, index) => {
              const SectionContent = RENDERERS[section.id];
              const questions = quiz[section.id] ?? [];

              return (
                <article className="chapter chapter--section" id={section.id} key={section.id}>
                  <div className="wrap">
                    <header className="section-head">
                      <span className="section-num" aria-hidden="true">
                        {chapter.number}.{index + 1}
                      </span>
                      <div className="section-title">
                        <p className="chapter-kicker">{chapter.title}</p>
                        <h3>{section.title}</h3>
                      </div>
                    </header>

                    <div className="chapter-body">
                      <p className="lede">
                        <Inline text={section.lede} />
                      </p>

                      {SectionContent ? <SectionContent /> : null}

                      {questions.length > 0 && (
                        <Quiz id={`quiz-${section.id}`} questions={questions} />
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        ))}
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
