import type { ReactNode } from 'react';

export type CalloutVariant =
  | 'note'
  | 'tip'
  | 'warning'
  | 'danger'
  | 'intuition'
  | 'mistake';

export interface CalloutProps {
  variant?: CalloutVariant;
  title?: string;
  lang?: 'en' | 'id';
  children: ReactNode;
}

const DEFAULT_TITLES: Record<'en' | 'id', Record<CalloutVariant, string>> = {
  en: {
    note: 'Key Note',
    tip: 'Pro Tip',
    warning: 'Watch Out',
    danger: 'Critical Warning',
    intuition: 'Mental Model & Intuition',
    mistake: 'Common Beginner Mistake',
  },
  id: {
    note: 'Catatan Penting',
    tip: 'Tips Praktis',
    warning: 'Perhatian',
    danger: 'Peringatan Kritis',
    intuition: 'Intuisi & Model Mental',
    mistake: 'Kesalahan Umum Pemula',
  },
};

const ICONS: Record<CalloutVariant, string> = {
  note: 'ℹ️',
  tip: '💡',
  warning: '⚠️',
  danger: '🚨',
  intuition: '🧠',
  mistake: '🛠️',
};

export function Callout({
  variant = 'note',
  title,
  lang = 'en',
  children,
}: CalloutProps) {
  const resolvedTitle = title ?? DEFAULT_TITLES[lang][variant];

  return (
    <aside
      className={`lai-callout lai-callout--${variant}`}
      aria-label={resolvedTitle}
    >
      <div className="lai-callout__title">
        <span aria-hidden="true">{ICONS[variant]}</span>
        <span>{resolvedTitle}</span>
      </div>
      <div className="lai-callout__body">{children}</div>
    </aside>
  );
}
