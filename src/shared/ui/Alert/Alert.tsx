import type { ReactNode } from 'react';
import './Alert.css';

export type AlertType = 'info' | 'success' | 'warning' | 'danger';

export interface AlertProps {
  type?: AlertType;
  title: string;
  message?: string;
  action?: ReactNode;
  className?: string;
}

function AlertIcon({ type }: { type: AlertType }) {
  switch (type) {
    case 'success':
      return (
        <svg className="alert__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="m8.5 12.5 2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'warning':
      return (
        <svg className="alert__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4 3 20h18L12 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 10v4m0 3h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'danger':
      return (
        <svg className="alert__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 8v5m0 3h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'info':
    default:
      return (
        <svg className="alert__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 11v5m0-8h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

/** Matches Figma component: Alert (02 Components). Type: Info, Success, Warning, Danger. */
export function Alert({
  type = 'info',
  title,
  message,
  action,
  className = '',
}: AlertProps) {
  return (
    <div
      className={`alert alert--${type} ${className}`.trim()}
      role={type === 'danger' ? 'alert' : 'status'}
    >
      <AlertIcon type={type} />
      <div className="alert__content">
        <p className="alert__title">{title}</p>
        {message && <p className="alert__message">{message}</p>}
      </div>
      {action && <div className="alert__action">{action}</div>}
    </div>
  );
}
