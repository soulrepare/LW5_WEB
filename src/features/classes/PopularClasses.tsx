import { Button, Tag } from '../../shared/ui';
import { ClassCard } from './ClassCard';
import {
  formatSessionMeta,
  formatSpotsTag,
  POPULAR_CLASSES,
} from './classesData';
import './PopularClasses.css';

export interface PopularClassesProps {
  getBookedCount?: (sessionId: string) => number;
  onOpenSchedule?: () => void;
  onSelectClass?: (id: string) => void;
}

export function PopularClasses({
  getBookedCount,
  onOpenSchedule,
  onSelectClass,
}: PopularClassesProps) {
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
          <Button
            variant="ghost"
            className="popular-classes__cta-desktop"
            onClick={onOpenSchedule}
          >
            Весь розклад →
          </Button>
        </div>

        <div className="popular-classes__grid">
          {POPULAR_CLASSES.map((item) => {
            const firstSession = item.sessions[0];
            const remaining = Math.max(
              0,
              firstSession.spots - (getBookedCount?.(firstSession.id) ?? 0),
            );
            const tag = formatSpotsTag(remaining);

            return (
              <a
                key={item.id}
                href={`#/class/${encodeURIComponent(item.id)}`}
                className="popular-classes__card-link"
                onClick={(event) => {
                  if (!onSelectClass) return;
                  event.preventDefault();
                  onSelectClass(item.id);
                }}
              >
                <ClassCard
                  title={item.title}
                  meta={formatSessionMeta(firstSession, item.durationMin)}
                  details={item.details}
                  media={<img src={item.image} alt={item.imageAlt} />}
                >
                  <Tag kind={tag.kind}>{tag.label}</Tag>
                </ClassCard>
              </a>
            );
          })}
        </div>

        <Button
          variant="ghost"
          fullWidth
          className="popular-classes__cta-mobile"
          onClick={onOpenSchedule}
        >
          Весь розклад →
        </Button>
      </div>
    </section>
  );
}
