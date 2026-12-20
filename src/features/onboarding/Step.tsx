import './Step.css';

export interface StepProps {
  number: string;
  title: string;
  description: string;
}

/** Matches Figma component: Step (02 Components). */
export function Step({ number, title, description }: StepProps) {
  return (
    <article className="step-card">
      <div className="step-card__badge" aria-hidden="true">
        {number}
      </div>
      <h3 className="step-card__title">{title}</h3>
      <p className="step-card__text">{description}</p>
    </article>
  );
}
