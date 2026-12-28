import heroImg from '../../assets/images/hero.png';
import { QuickSearch } from '../booking/QuickSearch';
import { PopularClasses } from '../classes/PopularClasses';
import { HowItWorks } from '../onboarding/HowItWorks';
import './HomePage.css';

export interface HomePageProps {
  getBookedCount?: (sessionId: string) => number;
  onSearch?: (filters: { type: string; date: string; time: string }) => void;
  onOpenSchedule?: () => void;
  onSelectClass?: (id: string) => void;
}

export function HomePage({
  getBookedCount,
  onSearch,
  onOpenSchedule,
  onSelectClass,
}: HomePageProps) {
  return (
    <main id="top" className="home-page">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__inner">
          <div className="hero__content">
            <p className="hero__overline">Онлайн-бронювання занять</p>
            <h1 id="hero-heading" className="hero__title">
              Забронюйте заняття у спортзалі за хвилину
            </h1>
            <p className="hero__subtitle">
              Оберіть напрям, дату й час - і місце за вами. Без дзвінків і черг,
              з підтвердженням одразу після бронювання.
            </p>
            <QuickSearch onSearch={onSearch} />
          </div>

          <figure className="hero__media">
            <img
              className="hero__img"
              src={heroImg}
              alt="Просторий сучасний спортзал Еталон із біговими доріжками та панорамними вікнами"
            />
          </figure>
        </div>
      </section>

      <PopularClasses
        getBookedCount={getBookedCount}
        onOpenSchedule={onOpenSchedule}
        onSelectClass={onSelectClass}
      />
      <HowItWorks />
    </main>
  );
}
