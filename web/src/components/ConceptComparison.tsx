export interface ComparisonRow {
  aspect: string;
  left: string;
  right: string;
}

export interface ConceptComparisonProps {
  title?: string;
  leftTitle: string;
  rightTitle: string;
  aspectLabel?: string;
  rows: readonly ComparisonRow[];
  lang?: 'en' | 'id';
}

export function ConceptComparison({
  title,
  leftTitle,
  rightTitle,
  aspectLabel,
  rows,
  lang = 'en',
}: ConceptComparisonProps) {
  const resolvedAspect = aspectLabel ?? (lang === 'id' ? 'Aspek' : 'Aspect');

  return (
    <section className="lai-card lai-comparison not-content">
      {title && <h3 className="lai-comparison__title">{title}</h3>}
      <div className="lai-comparison__scroll">
        <table className="lai-comparison__table">
          <thead>
            <tr>
              <th>{resolvedAspect}</th>
              <th>{leftTitle}</th>
              <th>{rightTitle}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.aspect}>
                <th scope="row">{row.aspect}</th>
                <td>{row.left}</td>
                <td>{row.right}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
