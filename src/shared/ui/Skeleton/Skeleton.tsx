import './Skeleton.css';

export type SkeletonShape = 'line' | 'block' | 'circle';

export interface SkeletonProps {
  shape?: SkeletonShape;
  className?: string;
}

/** Matches Figma component: Skeleton (02 Components). Shape: Line, Block, Circle. */
export function Skeleton({ shape = 'line', className = '' }: SkeletonProps) {
  return (
    <span
      className={`skeleton skeleton--${shape} ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
