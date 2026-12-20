import type { ReactNode } from 'react';
import { Logo } from '../../ui';
import './Header.css';

export type NavKey = 'none' | 'schedule' | 'bookings' | 'contacts';

export interface HeaderProps {
  active?: NavKey;
  themeSlot?: ReactNode;
}

const NAV_ITEMS: { key: Exclude<NavKey, 'none'>; label: string; href: string }[] = [
  { key: 'schedule', label: 'Розклад', href: '#popular-classes' },
  { key: 'bookings', label: 'Мої бронювання', href: '#how-it-works' },
  { key: 'contacts', label: 'Контакти', href: '#footer' },
];

/** Matches Figma component: Header (02 Components). Desktop 1440 & Mobile 360. */
export function Header({ active = 'none', themeSlot }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__left">
          <Logo />
          <nav className="site-header__nav" aria-label="Основна навігація">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  className={`site-header__link ${isActive ? 'site-header__link--active' : ''}`.trim()}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="site-header__actions">
          {themeSlot}
          <a
            href="#how-it-works"
            className="site-header__mobile-bookings"
            aria-label="Мої бронювання"
          >
            <svg
              className="site-header__mobile-icon"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <rect
                x="4"
                y="5"
                width="16"
                height="15"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M8 3v4m8-4v4M4 10h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
