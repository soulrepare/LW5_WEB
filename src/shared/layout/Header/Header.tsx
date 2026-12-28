import { useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Logo } from '../../ui';
import './Header.css';

export type NavKey = 'none' | 'schedule' | 'bookings' | 'contacts';

export interface HeaderProps {
  active?: NavKey;
  bookingsCount?: number;
  onNavigate?: (target: 'home' | Exclude<NavKey, 'none'>) => void;
  themeSlot?: ReactNode;
}

const NAV_ITEMS: { key: Exclude<NavKey, 'none'>; label: string; href: string }[] = [
  { key: 'schedule', label: 'Розклад', href: '#/schedule' },
  { key: 'bookings', label: 'Мої бронювання', href: '#/bookings' },
  { key: 'contacts', label: 'Контакти', href: '#/contacts' },
];

/** Matches Figma component: Header (02 Components) with animated sliding underline. */
export function Header({
  active = 'none',
  bookingsCount = 0,
  onNavigate,
  themeSlot,
}: HeaderProps) {
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Partial<Record<Exclude<NavKey, 'none'>, HTMLAnchorElement | null>>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  useLayoutEffect(() => {
    const update = () => {
      if (active === 'none') {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      const navEl = navRef.current;
      const activeEl = linkRefs.current[active];
      if (!navEl || !activeEl) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        visible: true,
      });
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [active, bookingsCount]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__left">
          <Logo
            href="#/"
            onClick={(event) => {
              if (!onNavigate) return;
              event.preventDefault();
              onNavigate('home');
            }}
          />
          <nav ref={navRef} className="site-header__nav" aria-label="Основна навігація">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.key;
              return (
                <a
                  key={item.key}
                  ref={(el) => {
                    linkRefs.current[item.key] = el;
                  }}
                  href={item.href}
                  className={`site-header__link ${isActive ? 'site-header__link--active' : ''}`.trim()}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    if (!onNavigate) return;
                    event.preventDefault();
                    onNavigate(item.key);
                  }}
                >
                  {item.label}
                  {item.key === 'bookings' && bookingsCount > 0 && (
                    <span className="site-header__count">{bookingsCount}</span>
                  )}
                </a>
              );
            })}
            <span
              className={`site-header__indicator ${indicator.visible ? 'site-header__indicator--visible' : ''}`.trim()}
              style={{
                width: `${indicator.width}px`,
                transform: `translateX(${indicator.left}px)`,
              }}
              aria-hidden="true"
            />
          </nav>
        </div>

        <div className="site-header__actions">
          {themeSlot}
          <a
            href="#/bookings"
            className="site-header__mobile-bookings"
            aria-label="Мої бронювання"
            onClick={(event) => {
              if (!onNavigate) return;
              event.preventDefault();
              onNavigate('bookings');
            }}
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
            {bookingsCount > 0 && (
              <span className="site-header__mobile-badge">{bookingsCount}</span>
            )}
          </a>
        </div>
      </div>
    </header>
  );
}
