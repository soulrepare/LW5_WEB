import { Step } from './Step';
import { ONBOARDING_STEPS } from './stepsData';
import './HowItWorks.css';

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="how-it-works"
      aria-labelledby="how-it-works-heading"
    >
      <div className="how-it-works__inner">
        <h2 id="how-it-works-heading" className="how-it-works__title">
          Як це працює
        </h2>
        <div className="how-it-works__grid">
          {ONBOARDING_STEPS.map((step) => (
            <Step
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
