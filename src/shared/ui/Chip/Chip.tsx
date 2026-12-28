import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Chip.css';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  children: ReactNode;
}

/** Matches Figma component: Chip (02 Components). Min height 44 px, pill radius. */
export function Chip({
  selected = false,
  type = 'button',
  className = '',
  children,
  ...rest
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={`chip ${selected ? 'chip--selected' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
