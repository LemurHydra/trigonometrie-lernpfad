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
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M2 16c2.5 0 2.5-9 5-9s2.5 9 5 9 2.5-9 5-9 2.5 9 5 9" />
    </svg>
  );
}

function AppShell() {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#/, '') || 'start');
  const [navOpen, setNavOpen] = useState(false);
  const { answers, reset } = useProgress();

  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash.replace(/^#/, '') || 'start');
      setNavOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const current = sections.find((section) => section.id === route) ?? null;
  const chapter = current ? chapterOf(current) : null;
  const currentIndex = current ? sections.indexOf(current) : -1;
  const previous = currentIndex > 0 ? sections[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null;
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

  const doneBySection = useMemo(() => {
    const result: Record<string, boolean> = {};
    for (const [sectionId, list] of Object.entries(quiz)) {
      result[sectionId] = list.every((question) => answers[question.id]?.correct);
    }
    return result;
  }, [answers]);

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

  return (
    <>
      <div className="shell">
        <aside className="sidebar" id="sidebar" data-open={navOpen}>
          <a className="brand" href="#start">
            <span className="brand__mark">
              <BrandMark />
            </span>
            <span>
              <span className="brand__name">Trigonometrie</span>
              <span className="brand__sub">Vom Kreis zur Welle</span>
            </span>
          </a>

          <div className="sidebar__progress">
            <div className="sidebar__progress-top">
              <span>Aufgaben gelöst</span>
              <b>
                {solved} / {totalQuestions}
              </b>
            </div>
            <div className="bar">
              <span style={{ width: `${percent}%` }} />
            </div>
          </div>

          <nav className="nav" aria-label="Kapitel und Abschnitte">
            <div className="nav__chapter">
              <div className="nav__label">Start</div>
              <a
                className="nav-item"
                href="#start"
                data-active={!current}
                onClick={() => setNavOpen(false)}
              >
                <span className="nav-item__dot" aria-hidden="true" />
                <span>Der rote Faden</span>
              </a>
            </div>

            {chapters.map((item) => (
              <div className="nav__chapter" key={item.id}>
                <div className="nav__label">
                  <span className="nav__num">{item.number}</span>
                  {item.title}
                </div>
                {item.sections.map((section) => (
                  <a
                    className="nav-item"
                    key={section.id}
                    href={`#${section.id}`}
                    data-active={current?.id === section.id}
                    data-done={Boolean(doneBySection[section.id])}
                    onClick={() => setNavOpen(false)}
                  >
                    <span className="nav-item__dot" aria-hidden="true" />
                    <span>{section.title}</span>
                  </a>
                ))}
              </div>
            ))}
          </nav>

          <div className="sidebar__foot">
            <p className="sidebar__hint">
              Fortschritt bleibt lokal in deinem Browser gespeichert – ohne Konto,
              ohne Anmeldung.
            </p>
            <button type="button" className="sidebar__reset" onClick={handleReset}>
              Fortschritt zurücksetzen
            </button>
          </div>
        </aside>

        <div className="main">
          <header className="topbar">
            <button
              type="button"
              className="topbar__menu"
              aria-expanded={navOpen}
              aria-controls="sidebar"
              onClick={() => setNavOpen((value) => !value)}
            >
              <span aria-hidden="true">☰</span> Menü
            </button>

            <span className="topbar__crumb">
              {current && chapter ? (
                <>
                  Kapitel <b>{chapter.number}</b> · {chapter.title}
                </>
              ) : (
                <>
                  Lernpfad · <b>Überblick</b>
                </>
              )}
            </span>

            <span className="topbar__spacer" />

            <span className="topbar__streak">
              {solved} / {totalQuestions} Aufgaben
            </span>
            <span className="topbar__bar" aria-hidden="true">
              <span style={{ width: `${percent}%` }} />
            </span>
          </header>

          <main className="page">
            {current && chapter && SectionContent ? (
              <>
                <header className="sec-head">
                  <span className="eyebrow">
                    Kapitel {chapter.number} · {chapter.title}
                  </span>
                  <h1>{current.title}</h1>
                  <p className="lede">
                    <Inline text={current.lede} />
                  </p>
                </header>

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

                <footer className="pagefoot">
                  <span>Trigonometrie · ein interaktiver Lernpfad</span>
                  <span>Formeln gesetzt mit KaTeX</span>
                </footer>
              </>
            ) : (
              <>
                <Overview />
                <footer className="pagefoot">
                  <span>Trigonometrie · ein interaktiver Lernpfad</span>
                  <span>4 Kapitel · {sections.length} Abschnitte</span>
                </footer>
              </>
            )}
          </main>
        </div>
      </div>

      <div
        className="backdrop"
        data-open={navOpen}
        aria-hidden="true"
        onClick={() => setNavOpen(false)}
      />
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
