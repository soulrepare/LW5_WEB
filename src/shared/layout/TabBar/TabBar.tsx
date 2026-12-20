import './TabBar.css';

export type TabKey = 'home' | 'schedule' | 'bookings' | 'contacts';

export interface TabBarProps {
  active?: TabKey;
}

const TABS: { key: TabKey; label: string; href: string }[] = [
  { key: 'home', label: 'Головна', href: '#top' },
  { key: 'schedule', label: 'Розклад', href: '#popular-classes' },
  { key: 'bookings', label: 'Мої бронювання', href: '#how-it-works' },
  { key: 'contacts', label: 'Контакти', href: '#footer' },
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

/** Matches Figma component: Tab Bar (02 Components). Visible on mobile ≤ 768px, touch target ≥ 44px. */
export function TabBar({ active = 'home' }: TabBarProps) {
  return (
    <nav className="tab-bar" aria-label="Мобільна навігація">
      {TABS.map((tab) => {
        const isActive = active === tab.key;
        return (
          <a
            key={tab.key}
            href={tab.href}
            className={`tab-bar__item ${isActive ? 'tab-bar__item--active' : ''}`.trim()}
            aria-current={isActive ? 'page' : undefined}
          >
            <TabIcon tab={tab.key} />
            <span className="tab-bar__label">{tab.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
