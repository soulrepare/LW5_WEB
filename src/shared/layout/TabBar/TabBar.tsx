import type { CSSProperties } from 'react';
import './TabBar.css';

export type TabKey = 'home' | 'schedule' | 'bookings' | 'contacts';

export interface TabBarProps {
  active?: TabKey;
  bookingsCount?: number;
  onNavigate?: (tab: TabKey) => void;
}

const TABS: { key: TabKey; label: string; href: string }[] = [
  { key: 'home', label: 'Головна', href: '#/' },
  { key: 'schedule', label: 'Розклад', href: '#/schedule' },
  { key: 'bookings', label: 'Мої бронювання', href: '#/bookings' },
  { key: 'contacts', label: 'Контакти', href: '#/contacts' },
];

function TabIcon({ tab }: { tab: TabKey }) {
  switch (tab) {
    case 'home':
      return (
        <svg className="tab-bar__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 11 12 4l8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'schedule':
      return (
        <svg className="tab-bar__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 3v4m8-4v4M4 10h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'bookings':
      return (
        <svg className="tab-bar__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 4h12v16l-6-4-6 4V4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'contacts':
      return (
        <svg className="tab-bar__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/** Matches Figma component: Tab Bar (02 Components) with animated sliding indicator. */
export function TabBar({
  active = 'home',
  bookingsCount = 0,
  onNavigate,
}: TabBarProps) {
  const activeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.key === active),
  );

  const trackStyle = {
    '--tab-index': activeIndex,
  } as CSSProperties;

  return (
    <nav className="tab-bar" aria-label="Мобільна навігація" style={trackStyle}>
      <span className="tab-bar__indicator" aria-hidden="true">
        <span className="tab-bar__indicator-line" />
      </span>

      {TABS.map((tab) => {
        const isActive = active === tab.key;
        const showBadge = tab.key === 'bookings' && bookingsCount > 0;
        return (
          <a
            key={tab.key}
            href={tab.href}
            className={`tab-bar__item ${isActive ? 'tab-bar__item--active' : ''}`.trim()}
            aria-current={isActive ? 'page' : undefined}
            onClick={(event) => {
              if (!onNavigate) return;
              event.preventDefault();
              onNavigate(tab.key);
            }}
          >
            <span className="tab-bar__icon-wrap">
              <TabIcon tab={tab.key} />
              {showBadge && (
                <span
                  className="tab-bar__badge"
                  aria-label={`${bookingsCount} бронювань`}
                >
                  {bookingsCount}
                </span>
              )}
            </span>
            <span className="tab-bar__label">{tab.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
