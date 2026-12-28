import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Checkbox,
  Chip,
  EmptyState,
  Select,
  Skeleton,
  Tag,
} from '../../shared/ui';
import type { SelectOption } from '../../shared/ui';
import { ClassCard } from '../classes/ClassCard';
import {
  ALL_CLASSES,
  CLASS_LEVEL_LABELS,
  CLASS_TYPE_LABELS,
  formatSessionMeta,
  formatSpotsTag,
} from '../classes/classesData';
import type {
  ClassLevel,
  ClassSession,
  ClassType,
  DateBucket,
  GymClassItem,
  TimeBucket,
} from '../classes/classesData';
import type { ScheduleFilterParams } from '../../app/useHashRoute';
import './SchedulePage.css';

type ViewState = 'data' | 'loading' | 'error';
type SortKey = 'time' | 'price' | 'spots';

const DATE_OPTIONS: { value: 'all' | DateBucket; label: string }[] = [
  { value: 'all', label: 'Усі дні' },
  { value: 'today', label: 'Сьогодні' },
  { value: 'tomorrow', label: 'Завтра' },
  { value: 'week', label: 'Цей тиждень' },
];

const TIME_OPTIONS: { value: 'any' | TimeBucket; label: string }[] = [
  { value: 'any', label: 'Будь-який час' },
  { value: 'morning', label: 'Ранок' },
  { value: 'day', label: 'День' },
  { value: 'evening', label: 'Вечір' },
];

const SORT_OPTIONS: SelectOption[] = [
  { value: 'time', label: 'Найближчі' },
  { value: 'price', label: 'Спочатку дешевші' },
  { value: 'spots', label: 'Більше місць' },
];

const ALL_TYPES = Object.keys(CLASS_TYPE_LABELS) as ClassType[];
const ALL_LEVELS = Object.keys(CLASS_LEVEL_LABELS) as ClassLevel[];

const DATE_RANK: Record<DateBucket, number> = { today: 0, tomorrow: 1, week: 2 };

export interface SchedulePageProps {
  initialFilters: ScheduleFilterParams;
  getBookedCount: (sessionId: string) => number;
  onGoHome: () => void;
  onSelectClass: (id: string) => void;
  onQuickBook: (item: GymClassItem, sessionId?: string) => void;
}

export function SchedulePage({
  initialFilters,
  getBookedCount,
  onGoHome,
  onSelectClass,
  onQuickBook,
}: SchedulePageProps) {
  const [dateFilter, setDateFilter] = useState<'all' | DateBucket>('all');
  const [timeFilter, setTimeFilter] = useState<'any' | TimeBucket>('any');
  const [selectedTypes, setSelectedTypes] = useState<ClassType[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<ClassLevel[]>([]);
  const [sortBy, setSortBy] = useState<SortKey>('time');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewState, setViewState] = useState<ViewState>('data');

  useEffect(() => {
    const nextDate = initialFilters.date;
    setDateFilter(
      nextDate === 'today' || nextDate === 'tomorrow' || nextDate === 'week'
        ? nextDate
        : 'all',
    );
    const nextTime = initialFilters.time;
    setTimeFilter(
      nextTime === 'morning' || nextTime === 'day' || nextTime === 'evening'
        ? nextTime
        : 'any',
    );
    const nextType = initialFilters.type as ClassType | undefined;
    setSelectedTypes(nextType && ALL_TYPES.includes(nextType) ? [nextType] : []);
    setSelectedLevels([]);
    setViewState('data');
  }, [initialFilters.date, initialFilters.time, initialFilters.type]);

  const toggleType = (type: ClassType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type],
    );
  };

  const toggleLevel = (level: ClassLevel) => {
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((item) => item !== level) : [...prev, level],
    );
  };

  const resetFilters = () => {
    setDateFilter('all');
    setTimeFilter('any');
    setSelectedTypes([]);
    setSelectedLevels([]);
  };

  const activeFilterCount =
    (dateFilter !== 'all' ? 1 : 0) +
    (timeFilter !== 'any' ? 1 : 0) +
    selectedTypes.length +
    selectedLevels.length;

  const filteredItems = useMemo(() => {
    const list: { item: GymClassItem; session: ClassSession; remaining: number }[] = [];

    for (const item of ALL_CLASSES) {
      if (selectedTypes.length > 0 && !selectedTypes.includes(item.type)) continue;
      if (selectedLevels.length > 0 && !selectedLevels.includes(item.level)) continue;

      const matchingSessions = item.sessions.filter((session) => {
        if (dateFilter !== 'all' && session.dateBucket !== dateFilter) return false;
        if (timeFilter !== 'any' && session.timeBucket !== timeFilter) return false;
        return true;
      });

      if (matchingSessions.length === 0) continue;

      const bestSession =
        matchingSessions.find((s) => s.spots - getBookedCount(s.id) > 0) ??
        matchingSessions[0];
      const remaining = Math.max(0, bestSession.spots - getBookedCount(bestSession.id));
      list.push({ item, session: bestSession, remaining });
    }

    list.sort((a, b) => {
      if (sortBy === 'price') return a.item.price - b.item.price;
      if (sortBy === 'spots') return b.remaining - a.remaining;
      const dateDiff = DATE_RANK[a.session.dateBucket] - DATE_RANK[b.session.dateBucket];
      if (dateDiff !== 0) return dateDiff;
      return a.session.time.localeCompare(b.session.time);
    });

    return list;
  }, [dateFilter, timeFilter, selectedTypes, selectedLevels, sortBy, getBookedCount]);

  const emptyReason = useMemo(() => {
    const parts: string[] = [];
    if (selectedTypes.length > 0) {
      parts.push(selectedTypes.map((t) => CLASS_TYPE_LABELS[t]).join(', '));
    }
    if (dateFilter !== 'all') {
      const opt = DATE_OPTIONS.find((o) => o.value === dateFilter);
      if (opt) parts.push(opt.label.toLowerCase());
    }
    if (timeFilter !== 'any') {
      const opt = TIME_OPTIONS.find((o) => o.value === timeFilter);
      if (opt) parts.push(opt.label.toLowerCase());
    }
    if (selectedLevels.length > 0) {
      parts.push(selectedLevels.map((l) => CLASS_LEVEL_LABELS[l].toLowerCase()).join(', '));
    }
    return parts.length > 0
      ? `За вибраними параметрами (${parts.join(' · ')}) сеансів не знайдено. Спробуйте іншу дату або скиньте обмеження.`
      : 'Наразі в розкладі немає занять за цими умовами. Скиньте фільтри, щоб побачити всі напрями.';
  }, [dateFilter, timeFilter, selectedTypes, selectedLevels]);

  const filterPanelContent = (
    <div className="filters-panel">
      <div className="filters-panel__head">
        <h2 className="filters-panel__title">Фільтри</h2>
        {activeFilterCount > 0 && (
          <Button variant="ghost" onClick={resetFilters}>
            Скинути
          </Button>
        )}
      </div>

      <div className="filters-panel__group">
        <p className="filters-panel__label">Дата</p>
        <div className="filters-panel__chips">
          {DATE_OPTIONS.map((opt) => (
            <Chip
              key={opt.value}
              selected={dateFilter === opt.value}
              onClick={() => setDateFilter(opt.value)}
            >
              {opt.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="filters-panel__group">
        <p className="filters-panel__label">Час дня</p>
        <div className="filters-panel__chips">
          {TIME_OPTIONS.map((opt) => (
            <Chip
              key={opt.value}
              selected={timeFilter === opt.value}
              onClick={() => setTimeFilter(opt.value)}
            >
              {opt.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="filters-panel__group">
        <p className="filters-panel__label">Напрям</p>
        <div className="filters-panel__checks">
          {ALL_TYPES.map((type) => (
            <Checkbox
              key={type}
              label={CLASS_TYPE_LABELS[type]}
              checked={selectedTypes.includes(type)}
              onChange={() => toggleType(type)}
            />
          ))}
        </div>
      </div>

      <div className="filters-panel__group">
        <p className="filters-panel__label">Рівень</p>
        <div className="filters-panel__checks">
          {ALL_LEVELS.map((level) => (
            <Checkbox
              key={level}
              label={CLASS_LEVEL_LABELS[level]}
              checked={selectedLevels.includes(level)}
              onChange={() => toggleLevel(level)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <main className="schedule-page">
      <div className="schedule-page__inner">
        <nav className="breadcrumb" aria-label="Хлібні крихти">
          <a
            href="#/"
            className="breadcrumb__link"
            onClick={(event) => {
              event.preventDefault();
              onGoHome();
            }}
          >
            Головна
          </a>
          <span className="breadcrumb__sep" aria-hidden="true">
            /
          </span>
          <span className="breadcrumb__current" aria-current="page">
            Розклад
          </span>
        </nav>

        <header className="schedule-page__header">
          <div>
            <h1 className="schedule-page__title">Розклад занять</h1>
            <p className="schedule-page__subtitle">
              Оберіть напрям, зручну дату й час. Запис підтверджується одразу.
            </p>
          </div>

          <div
            className="state-switcher"
            role="group"
            aria-label="Стан даних для перевірки"
          >
            <button
              type="button"
              className={`state-switcher__btn ${viewState === 'data' ? 'state-switcher__btn--active' : ''}`.trim()}
              aria-pressed={viewState === 'data'}
              onClick={() => setViewState('data')}
            >
              Дані
            </button>
            <button
              type="button"
              className={`state-switcher__btn ${viewState === 'loading' ? 'state-switcher__btn--active' : ''}`.trim()}
              aria-pressed={viewState === 'loading'}
              onClick={() => setViewState('loading')}
            >
              Завантаження
            </button>
            <button
              type="button"
              className={`state-switcher__btn ${viewState === 'error' ? 'state-switcher__btn--active' : ''}`.trim()}
              aria-pressed={viewState === 'error'}
              onClick={() => setViewState('error')}
            >
              Помилка
            </button>
          </div>
        </header>

        <div className="schedule-mobile-bar">
          <div className="schedule-mobile-bar__chips" role="group" aria-label="Швидкий вибір дати">
            {DATE_OPTIONS.map((opt) => (
              <Chip
                key={opt.value}
                selected={dateFilter === opt.value}
                onClick={() => setDateFilter(opt.value)}
              >
                {opt.label}
              </Chip>
            ))}
          </div>
          <Button
            variant={mobileFiltersOpen ? 'primary' : 'secondary'}
            aria-expanded={mobileFiltersOpen}
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
          >
            {activeFilterCount > 0 ? `Фільтри (${activeFilterCount})` : 'Фільтри'}
          </Button>
        </div>

        {mobileFiltersOpen && (
          <div className="schedule-mobile-drawer">{filterPanelContent}</div>
        )}

        <div className="schedule-layout">
          <aside className="schedule-sidebar" aria-label="Фільтри розкладу">
            {filterPanelContent}
          </aside>

          <section className="schedule-results" aria-label="Список занять">
            <div className="schedule-toolbar">
              <p className="schedule-toolbar__count">
                {viewState === 'loading'
                  ? 'Оновлюємо розклад…'
                  : viewState === 'error'
                    ? 'Помилка завантаження'
                    : `Знайдено занять: ${filteredItems.length}`}
              </p>

              <div className="schedule-toolbar__sort">
                <Select
                  label="Сортування"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortKey)}
                  options={SORT_OPTIONS}
                />
              </div>
            </div>

            {viewState === 'loading' && (
              <div className="schedule-skeleton-list" aria-busy="true">
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx} className="schedule-skeleton-card">
                    <Skeleton shape="block" className="schedule-skeleton-card__media" />
                    <div className="schedule-skeleton-card__body">
                      <Skeleton shape="line" className="schedule-skeleton-card__title" />
                      <Skeleton shape="line" />
                      <Skeleton shape="line" className="schedule-skeleton-card__short" />
                      <div className="schedule-skeleton-card__footer">
                        <Skeleton shape="line" className="schedule-skeleton-card__tag" />
                        <Skeleton shape="line" className="schedule-skeleton-card__btn" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {viewState === 'error' && (
              <div className="schedule-state-stack">
                <Alert
                  type="danger"
                  title="Не вдалося завантажити розклад"
                  message="Перевірте зʼєднання або повторіть спробу через кілька секунд."
                />
                <EmptyState
                  type="error"
                  title="Тимчасова помилка"
                  text="Локальні бронювання збережено. Спробуйте оновити список занять."
                  actions={
                    <Button variant="primary" onClick={() => setViewState('data')}>
                      Спробувати знову
                    </Button>
                  }
                />
              </div>
            )}

            {viewState === 'data' && filteredItems.length === 0 && (
              <EmptyState
                type="empty"
                title="Занять не знайдено"
                text={emptyReason}
                actions={
                  <Button variant="primary" onClick={resetFilters}>
                    Скинути фільтри
                  </Button>
                }
              />
            )}

            {viewState === 'data' && filteredItems.length > 0 && (
              <div className="schedule-list">
                {filteredItems.map(({ item, session, remaining }) => {
                  const tag = formatSpotsTag(remaining);
                  return (
                    <ClassCard
                      key={item.id}
                      layout="row"
                      title={item.title}
                      meta={formatSessionMeta(session, item.durationMin)}
                      details={`${item.details} · ${session.hall} · ${item.price} ₴`}
                      media={
                        <button
                          type="button"
                          className="schedule-card-media-btn"
                          aria-label={`Детальніше: ${item.title}`}
                          onClick={() => onSelectClass(item.id)}
                        >
                          <img src={item.image} alt={item.imageAlt} />
                        </button>
                      }
                    >
                      <div className="schedule-card-footer">
                        <Tag kind={tag.kind}>{tag.label}</Tag>
                        <div className="schedule-card-footer__actions">
                          <Button
                            variant="ghost"
                            onClick={() => onSelectClass(item.id)}
                          >
                            Деталі
                          </Button>
                          <Button
                            variant="secondary"
                            onClick={() => onQuickBook(item, session.id)}
                          >
                            Обрати
                          </Button>
                        </div>
                      </div>
                    </ClassCard>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
