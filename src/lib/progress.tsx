import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type AnswerRecord = { choice: number; correct: boolean };
export type AnswerMap = Record<string, AnswerRecord>;

type ProgressContextValue = {
  answers: AnswerMap;
  record: (questionId: string, choice: number, correct: boolean) => void;
  reset: () => void;
};

const STORAGE_KEY = 'trigonometrie-lernpfad-v1';

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadAnswers(): AnswerMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const entries = Object.entries(parsed as Record<string, unknown>);
    const clean: AnswerMap = {};
    for (const [key, value] of entries) {
      if (
        value &&
        typeof value === 'object' &&
        typeof (value as AnswerRecord).choice === 'number' &&
        typeof (value as AnswerRecord).correct === 'boolean'
      ) {
        clean[key] = {
          choice: (value as AnswerRecord).choice,
          correct: (value as AnswerRecord).correct,
        };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<AnswerMap>(() => loadAnswers());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      /* Speicher voll oder blockiert – Fortschritt bleibt dann nur in der Sitzung. */
    }
  }, [answers]);

  const record = useCallback((questionId: string, choice: number, correct: boolean) => {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: { choice, correct },
    }));
  }, []);

  const reset = useCallback(() => {
    setAnswers({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignorieren */
    }
  }, []);

  const value = useMemo(
    () => ({ answers, record, reset }),
    [answers, record, reset],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress muss innerhalb des ProgressProvider verwendet werden.');
  return ctx;
}
