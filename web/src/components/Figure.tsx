export interface FigureProps {
  src: string;
  alt: string;
  caption: string;
  sourceLabel?: string;
  sourceUrl?: string;
  lightSurface?: boolean;
  maxWidth?: string;
}

export function Figure({
  src,
  alt,
  caption,
  sourceLabel,
  sourceUrl,
  lightSurface = false,
  maxWidth = '680px',
}: FigureProps) {
  return (
    <figure className="lai-figure not-content">
      <div
        className={`lai-figure__frame ${
          lightSurface ? 'lai-figure__frame--light' : ''
        }`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ maxWidth }}
          className="lai-figure__img"
        />
      </div>
      <figcaption className="lai-figure__caption">
        <span>{caption}</span>
        {sourceLabel && sourceUrl && (
          <span className="lai-figure__source">
            {' '}
            —{' '}
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
              {sourceLabel}
            </a>
          </span>
        )}
      </figcaption>
    </figure>
  );
}
