import { Button, Tag } from '../../shared/ui';
import { ClassCard } from './ClassCard';
import { POPULAR_CLASSES } from './classesData';
import './PopularClasses.css';

export function PopularClasses() {
  return (
    <section
      id="popular-classes"
      className="popular-classes"
      aria-labelledby="popular-classes-heading"
    >
      <div className="popular-classes__inner">
        <div className="popular-classes__header">
          <h2 id="popular-classes-heading" className="popular-classes__title">
            Популярні заняття
          </h2>
          <Button variant="ghost" className="popular-classes__cta-desktop">
            Весь розклад →
          </Button>
        </div>

        <div className="popular-classes__grid">
          {POPULAR_CLASSES.map((item) => (
            <ClassCard
              key={item.id}
              title={item.title}
              meta={item.meta}
              details={item.details}
              media={<img src={item.image} alt={item.imageAlt} />}
            >
              <Tag kind={item.spotsKind}>{item.spotsLabel}</Tag>
            </ClassCard>
          ))}
        </div>

        <Button variant="ghost" fullWidth className="popular-classes__cta-mobile">
          Весь розклад →
        </Button>
      </div>
    </section>
  );
}
