import type { ReactNode } from 'react';
import './Tag.css';

export type TagKind = 'neutral' | 'brand' | 'success' | 'warning' | 'danger';

export interface TagProps {
  kind?: TagKind;
  children: ReactNode;
  className?: string;
}

/** Matches Figma component: Tag (02 Components). Kind: Neutral, Brand, Success, Warning, Danger. */
export function Tag({ kind = 'neutral', children, className = '' }: TagProps) {
  return (
    <span className={`tag tag--${kind} ${className}`.trim()}>{children}</span>
  );
}
