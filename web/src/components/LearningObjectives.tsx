export interface LearningObjectivesProps {
  items: readonly string[];
  title?: string;
  estimatedTime?: string;
  prerequisites?: readonly string[];
  lang?: 'en' | 'id';
}

const LABELS = {
  en: {
    title: 'Learning Objectives',
    subtitle: 'By the end of this lesson, you will be able to:',
    time: 'Estimated time',
    prerequisites: 'Prerequisites',
  },
  id: {
    title: 'Tujuan Pembelajaran',
    subtitle: 'Setelah menyelesaikan modul ini, kamu akan mampu:',
    time: 'Estimasi waktu',
    prerequisites: 'Prasyarat',
  },
} as const;

export function LearningObjectives({
  items,
  title,
  estimatedTime,
  prerequisites,
  lang = 'en',
}: LearningObjectivesProps) {
  const copy = LABELS[lang];

  return (
    <section
      className="lai-card lai-objectives not-content"
      aria-label={title ?? copy.title}
    >
      <div className="lai-objectives__header">
        <div className="lai-objectives__title-row">
          <span className="lai-badge lai-badge--accent" aria-hidden="true">
            {lang === 'id' ? 'Target' : 'Goals'}
          </span>
          <h2 className="lai-objectives__title">{title ?? copy.title}</h2>
        </div>
        {estimatedTime && (
          <span className="lai-pill">
            {copy.time}: <strong>{estimatedTime}</strong>
          </span>
        )}
      </div>

      <p className="lai-objectives__subtitle">{copy.subtitle}</p>

      <ul className="lai-objectives__list">
        {items.map((item) => (
          <li key={item} className="lai-objectives__item">
            <span className="lai-objectives__check" aria-hidden="true">
              ✓
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {prerequisites && prerequisites.length > 0 && (
        <div className="lai-objectives__prereqs">
          <span className="lai-objectives__prereqs-label">
            {copy.prerequisites}:
          </span>
          <div className="lai-objectives__tags">
            {prerequisites.map((prereq) => (
              <span key={prereq} className="lai-tag">
                {prereq}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
