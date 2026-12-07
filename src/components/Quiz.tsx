import type { Question } from '../content';
import { useProgress } from '../lib/progress';
import { Inline } from './Prose';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function Quiz({ id, questions }: { id: string; questions: Question[] }) {
  const { answers, record } = useProgress();
  const solved = questions.filter((question) => answers[question.id]?.correct).length;

  return (
    <section className="quiz" id={id} aria-label="Aufgaben zum Abschnitt">
      <div className="quiz__head">
        <h2>Teste dich</h2>
        <span className="quiz__count">
          {solved} / {questions.length} richtig
        </span>
      </div>

      {questions.map((question, index) => {
        const answer = answers[question.id];
        const isSolved = Boolean(answer?.correct);

        return (
          <div className="q" key={question.id} data-solved={isSolved}>
            <div className="q__top">
              <span className="q__num">{String(index + 1).padStart(2, '0')}</span>
              <p className="q__text">
                <Inline text={question.prompt} />
              </p>
            </div>

            <div className="q__options">
              {question.options.map((option, optionIndex) => {
                let state: 'idle' | 'wrong' | 'right' = 'idle';
                if (answer) {
                  if (optionIndex === answer.choice && !answer.correct) state = 'wrong';
                  if (isSolved && optionIndex === question.correct) state = 'right';
                }

                return (
                  <button
                    type="button"
                    key={option}
                    className="opt"
                    data-state={state}
                    disabled={isSolved}
                    onClick={() =>
                      record(question.id, optionIndex, optionIndex === question.correct)
                    }
                  >
                    <span className="opt__key">{LETTERS[optionIndex] ?? '?'}</span>
                    <span>
                      <Inline text={option} />
                    </span>
                  </button>
                );
              })}
            </div>

            {answer && (
              <div
                className="q__feedback"
                data-kind={answer.correct ? 'right' : 'wrong'}
                role="status"
              >
                {answer.correct ? (
                  <>
                    <strong>Richtig.</strong> <Inline text={question.why} />
                  </>
                ) : (
                  <>Noch nicht richtig – probier eine andere Möglichkeit aus.</>
                )}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
