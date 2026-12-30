import { useState } from 'react';

export interface CompletionChecklistProps {
  title?: string;
  items: readonly string[];
  lang?: 'en' | 'id';
}

const COPY = {
  en: {
    title: 'Module Completion Criteria',
    subtitle: 'Check off each skill as you verify it in your own practice environment.',
    completed: 'completed',
    ready: 'Ready for the next module!',
  },
  id: {
    title: 'Kriteria Penyelesaian Modul',
    subtitle: 'Centang setiap kemampuan setelah kamu mempraktikkannya sendiri.',
    completed: 'selesai',
    ready: 'Siap melanjutkan ke modul berikutnya!',
  },
} as const;

export function CompletionChecklist({
  title,
  items,
  lang = 'en',
}: CompletionChecklistProps) {
  const copy = COPY[lang];
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const completedCount = items.reduce(
    (count, _, index) => (checked[index] ? count + 1 : count),
    0,
  );
  const allDone = completedCount === items.length && items.length > 0;

  const toggleItem = (index: number) => {
    setChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section
      className="lai-card lai-checklist not-content"
      aria-label={title ?? copy.title}
    >
      <div className="lai-checklist__header">
        <div>
          <h3 className="lai-checklist__title">{title ?? copy.title}</h3>
          <p className="lai-checklist__subtitle">{copy.subtitle}</p>
        </div>
        <span className={`lai-pill ${allDone ? 'lai-pill--success' : ''}`}>
          <strong>
            {completedCount}/{items.length}
          </strong>{' '}
          {copy.completed}
        </span>
      </div>

      <ul className="lai-checklist__list">
        {items.map((item, index) => {
          const isChecked = Boolean(checked[index]);
          return (
            <li key={item} className="lai-checklist__item">
              <label className="lai-checklist__label">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(index)}
                  className="lai-checklist__checkbox"
                />
                <span className={isChecked ? 'lai-checklist__text--done' : ''}>
                  {item}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      {allDone && <p className="lai-checklist__banner">🎉 {copy.ready}</p>}
    </section>
  );
}
