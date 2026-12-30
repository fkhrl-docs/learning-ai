import type { ReactNode } from 'react';

export type ExerciseDifficulty = 'basic' | 'intermediate' | 'challenge';

export interface ExerciseCardProps {
  id: string;
  title: string;
  difficulty: ExerciseDifficulty;
  prerequisites?: readonly string[];
  objectives?: readonly string[];
  acceptanceCriteria?: readonly string[];
  hints?: readonly string[];
  lang?: 'en' | 'id';
  children: ReactNode;
}

const DIFFICULTY_LABELS: Record<'en' | 'id', Record<ExerciseDifficulty, string>> = {
  en: {
    basic: 'Basic',
    intermediate: 'Intermediate',
    challenge: 'Challenge',
  },
  id: {
    basic: 'Dasar',
    intermediate: 'Menengah',
    challenge: 'Tantangan',
  },
};

const COPY = {
  en: {
    prerequisites: 'Prerequisites',
    objectives: 'Learning Objectives',
    acceptance: 'Acceptance Criteria',
    hints: 'Need a Hint?',
    hintPrefix: 'Hint',
  },
  id: {
    prerequisites: 'Prasyarat',
    objectives: 'Tujuan Latihan',
    acceptance: 'Kriteria Penyelesaian',
    hints: 'Butuh Petunjuk?',
    hintPrefix: 'Petunjuk',
  },
} as const;

export function ExerciseCard({
  id,
  title,
  difficulty,
  prerequisites,
  objectives,
  acceptanceCriteria,
  hints,
  lang = 'en',
  children,
}: ExerciseCardProps) {
  const copy = COPY[lang];

  return (
    <article className="lai-card lai-exercise" id={id.toLowerCase()}>
      <header className="lai-exercise__header not-content">
        <div className="lai-exercise__meta">
          <span className="lai-code-pill">{id}</span>
          <span className={`lai-badge lai-badge--${difficulty}`}>
            {DIFFICULTY_LABELS[lang][difficulty]}
          </span>
        </div>
        <h3 className="lai-exercise__title">{title}</h3>
        {prerequisites && prerequisites.length > 0 && (
          <div className="lai-exercise__prereqs">
            <span>{copy.prerequisites}:</span>
            {prerequisites.map((item) => (
              <span key={item} className="lai-tag">
                {item}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="lai-exercise__body">{children}</div>

      {objectives && objectives.length > 0 && (
        <div className="lai-exercise__section not-content">
          <h4>{copy.objectives}</h4>
          <ul>
            {objectives.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {acceptanceCriteria && acceptanceCriteria.length > 0 && (
        <div className="lai-exercise__section not-content">
          <h4>{copy.acceptance}</h4>
          <ul className="lai-exercise__criteria">
            {acceptanceCriteria.map((criterion) => (
              <li key={criterion}>
                <span aria-hidden="true">☐</span> {criterion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {hints && hints.length > 0 && (
        <div className="lai-exercise__hints not-content">
          <details className="lai-details">
            <summary>{copy.hints}</summary>
            <ol className="lai-exercise__hint-list">
              {hints.map((hint, index) => (
                <li key={hint}>
                  <strong>
                    {copy.hintPrefix} {index + 1}:
                  </strong>{' '}
                  {hint}
                </li>
              ))}
            </ol>
          </details>
        </div>
      )}
    </article>
  );
}
