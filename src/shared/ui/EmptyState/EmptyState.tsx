import type { ReactNode } from 'react';
import './EmptyState.css';

export type EmptyStateType = 'empty' | 'error';

export interface EmptyStateProps {
  type?: EmptyStateType;
  title: string;
  text: string;
  actions?: ReactNode;
  className?: string;
}

/** Matches Figma component: Empty State (02 Components). Type: Empty, Error. */
export function EmptyState({
  type = 'empty',
  title,
  text,
  actions,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`empty-state empty-state--${type} ${className}`.trim()}
      role={type === 'error' ? 'alert' : 'status'}
    >
      <div className="empty-state__icon-wrap" aria-hidden="true">
        {type === 'error' ? (
          <svg className="empty-state__icon" viewBox="0 0 24 24" fill="none">
            <path d="M12 4 3 20h18L12 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12 10v4m0 3h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ) : (
          <svg className="empty-state__icon" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
            <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__text">{text}</p>
      {actions && <div className="empty-state__actions">{actions}</div>}
    </div>
  );
}
