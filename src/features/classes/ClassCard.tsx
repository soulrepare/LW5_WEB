import type { ReactNode } from 'react';
import './ClassCard.css';

export type ClassCardLayout = 'grid' | 'row';

export interface ClassCardProps {
  title: string;
  meta: string;
  details: string;
  layout?: ClassCardLayout;
  /** Named slot matching Figma Class Card "Media" slot. */
  media?: ReactNode;
  /** Optional footer content (e.g. Tag badge or CTA Button). */
  children?: ReactNode;
}

/** Matches Figma component: Class Card (02 Components). Layout: Grid, Row. */
export function ClassCard({
  title,
  meta,
  details,
  layout = 'grid',
  media,
  children,
}: ClassCardProps) {
  return (
    <article className={`class-card class-card--${layout}`}>
      {media && <div className="class-card__media">{media}</div>}
      <div className="class-card__body">
        <h3 className="class-card__title">{title}</h3>
        <p className="class-card__meta">{meta}</p>
        <p className="class-card__details">{details}</p>
        {children && <div className="class-card__footer">{children}</div>}
      </div>
    </article>
  );
}
