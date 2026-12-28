import type { MouseEvent } from 'react';
import './Logo.css';

export interface LogoProps {
  href?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

/** Matches Figma component: Logo (02 Components). Vector dumbbell mark uses currentColor. */
export function Logo({ href = '#/', onClick, className = '' }: LogoProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`logo ${className}`.trim()}
      aria-label="Еталон - на головну"
    >
      <svg
        className="logo__mark"
        viewBox="0 0 42 28"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="0" y="9.5" width="2.4" height="9" rx="1.2" fill="currentColor" />
        <rect x="3.8" y="5" width="3.8" height="18" rx="1.9" fill="currentColor" />
        <rect x="9" y="1" width="5.2" height="26" rx="2.6" fill="currentColor" />
        <rect x="13" y="11.5" width="16" height="5" fill="currentColor" />
        <rect x="27.8" y="1" width="5.2" height="26" rx="2.6" fill="currentColor" />
        <rect x="34.4" y="5" width="3.8" height="18" rx="1.9" fill="currentColor" />
        <rect x="39.6" y="9.5" width="2.4" height="9" rx="1.2" fill="currentColor" />
      </svg>
      <span className="logo__wordmark">Еталон</span>
    </a>
  );
}
