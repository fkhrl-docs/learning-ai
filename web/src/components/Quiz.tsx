import { useState } from 'react';

export interface QuizOption {
  label: string;
  explanation?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  code?: string;
  options: readonly QuizOption[];
  correctIndex: number;
  explanation: string;
}

export interface QuizProps {
  title?: string;
  questions: readonly QuizQuestion[];
  lang?: 'en' | 'id';
}

const COPY = {
  en: {
    defaultTitle: 'Knowledge Check',
    submit: 'Check Answer',
    reset: 'Reset Quiz',
    correct: 'Correct!',
    incorrect: 'Not quite — review the explanation below.',
    score: 'Score',
    whyCorrect: 'Explanation',
    whyDistractor: 'Why this option is incorrect',
    selectPrompt: 'Select an answer to check your understanding.',
  },
  id: {
    defaultTitle: 'Uji Pemahaman',
    submit: 'Periksa Jawaban',
    reset: 'Ulangi Kuis',
    correct: 'Benar!',
    incorrect: 'Belum tepat — simak penjelasan di bawah ini.',
    score: 'Skor',
    whyCorrect: 'Penjelasan',
    whyDistractor: 'Mengapa opsi ini kurang tepat',
    selectPrompt: 'Pilih salah satu jawaban untuk menguji pemahamanmu.',
  },
} as const;

export function Quiz({ title, questions, lang = 'en' }: QuizProps) {
  const copy = COPY[lang];
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(revealed).length;
  const correctCount = questions.reduce((acc, q) => {
    if (revealed[q.id] && selected[q.id] === q.correctIndex) {
      return acc + 1;
    }
    return acc;
  }, 0);

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (revealed[questionId]) {
      return;
    }
    setSelected((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleReveal = (questionId: string) => {
    if (selected[questionId] === undefined) {
      return;
    }
    setRevealed((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleReset = () => {
    setSelected({});
    setRevealed({});
  };

  return (
    <section className="lai-card lai-quiz not-content" aria-label={title ?? copy.defaultTitle}>
      <div className="lai-quiz__header">
        <div>
          <h3 className="lai-quiz__title">{title ?? copy.defaultTitle}</h3>
          <p className="lai-quiz__subtitle">{copy.selectPrompt}</p>
        </div>
        <div className="lai-quiz__controls">
          <span className="lai-pill">
            {copy.score}:{' '}
            <strong>
              {correctCount}/{questions.length}
            </strong>
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              className="lai-button lai-button--ghost"
              onClick={handleReset}
            >
              {copy.reset}
            </button>
          )}
        </div>
      </div>

      <div className="lai-quiz__questions">
        {questions.map((question, qIndex) => {
          const picked = selected[question.id];
          const isRevealed = Boolean(revealed[question.id]);
          const isCorrect = picked === question.correctIndex;

          return (
            <fieldset key={question.id} className="lai-quiz__question">
              <legend className="lai-quiz__legend">
                <span className="lai-code-pill">{question.id}</span>
                <span>
                  {qIndex + 1}. {question.prompt}
                </span>
              </legend>

              {question.code && (
                <pre className="lai-quiz__code">
                  <code>{question.code}</code>
                </pre>
              )}

              <div className="lai-quiz__options">
                {question.options.map((option, optIndex) => {
                  const isPicked = picked === optIndex;
                  const isAnswer = optIndex === question.correctIndex;
                  let stateClass = '';
                  if (isRevealed) {
                    if (isAnswer) {
                      stateClass = 'lai-quiz__option--correct';
                    } else if (isPicked) {
                      stateClass = 'lai-quiz__option--incorrect';
                    }
                  } else if (isPicked) {
                    stateClass = 'lai-quiz__option--selected';
                  }

                  return (
                    <button
                      key={`${question.id}-${optIndex}`}
                      type="button"
                      className={`lai-quiz__option ${stateClass}`}
                      onClick={() => handleSelect(question.id, optIndex)}
                      aria-pressed={isPicked}
                      disabled={isRevealed}
                    >
                      <span className="lai-quiz__option-letter">
                        {String.fromCharCode(65 + optIndex)}
                      </span>
                      <span className="lai-quiz__option-text">{option.label}</span>
                    </button>
                  );
                })}
              </div>

              {!isRevealed ? (
                <div className="lai-quiz__actions">
                  <button
                    type="button"
                    className="lai-button lai-button--primary"
                    disabled={picked === undefined}
                    onClick={() => handleReveal(question.id)}
                  >
                    {copy.submit}
                  </button>
                </div>
              ) : (
                <div
                  className={`lai-quiz__feedback ${
                    isCorrect
                      ? 'lai-quiz__feedback--correct'
                      : 'lai-quiz__feedback--incorrect'
                  }`}
                >
                  <p className="lai-quiz__feedback-status">
                    {isCorrect ? `✓ ${copy.correct}` : `✕ ${copy.incorrect}`}
                  </p>
                  <p>
                    <strong>{copy.whyCorrect}:</strong> {question.explanation}
                  </p>
                  {!isCorrect &&
                    picked !== undefined &&
                    question.options[picked]?.explanation && (
                      <p className="lai-quiz__distractor">
                        <strong>{copy.whyDistractor}:</strong>{' '}
                        {question.options[picked].explanation}
                      </p>
                    )}
                </div>
              )}
            </fieldset>
          );
        })}
      </div>
    </section>
  );
}
