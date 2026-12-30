import type { ReactNode } from 'react';

export interface CodeExampleProps {
  title: string;
  badge?: string;
  expectedOutput?: string;
  explanation?: string;
  lang?: 'en' | 'id';
  children: ReactNode;
}

const LABELS = {
  en: {
    output: 'Expected Output',
    explanation: 'Why this happens',
  },
  id: {
    output: 'Output yang Diharapkan',
    explanation: 'Mengapa ini terjadi',
  },
} as const;

export function CodeExample({
  title,
  badge,
  expectedOutput,
  explanation,
  lang = 'en',
  children,
}: CodeExampleProps) {
  const copy = LABELS[lang];

  return (
    <figure className="lai-code-example">
      <figcaption className="lai-code-example__header">
        <span className="lai-code-example__title">{title}</span>
        {badge && <span className="lai-badge lai-badge--subtle">{badge}</span>}
      </figcaption>

      <div className="lai-code-example__code">{children}</div>

      {expectedOutput && (
        <div className="lai-code-example__output not-content">
          <div className="lai-code-example__section-label">{copy.output}</div>
          <pre className="lai-code-example__pre">
            <code>{expectedOutput}</code>
          </pre>
        </div>
      )}

      {explanation && (
        <div className="lai-code-example__explanation">
          <strong>{copy.explanation}:</strong> {explanation}
        </div>
      )}
    </figure>
  );
}
