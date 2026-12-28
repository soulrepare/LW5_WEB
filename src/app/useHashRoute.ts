import { useCallback, useEffect, useState } from 'react';

export interface ScheduleFilterParams {
  type?: string;
  date?: string;
  time?: string;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'schedule'; filters: ScheduleFilterParams }
  | { page: 'class'; id: string }
  | { page: 'bookings' }
  | { page: 'contacts' }
  | { page: 'confirmation'; bookingId?: string };

export function parseHashRoute(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#/, '');
  const [pathPart, queryPart = ''] = cleaned.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const params = new URLSearchParams(queryPart);

  if (path === '/schedule') {
    const type = params.get('type') ?? undefined;
    const date = params.get('date') ?? undefined;
    const time = params.get('time') ?? undefined;
    return { page: 'schedule', filters: { type, date, time } };
  }

  if (path.startsWith('/class/')) {
    const id = decodeURIComponent(path.slice('/class/'.length)).trim();
    if (id) return { page: 'class', id };
  }

  if (path === '/bookings') return { page: 'bookings' };
  if (path === '/contacts') return { page: 'contacts' };

  if (path === '/confirmation') {
    return { page: 'confirmation', bookingId: params.get('id') ?? undefined };
  }

  return { page: 'home' };
}

export function buildHashRoute(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'schedule': {
      const params = new URLSearchParams();
      if (route.filters.type && route.filters.type !== 'all') {
        params.set('type', route.filters.type);
      }
      if (route.filters.date && route.filters.date !== 'all') {
        params.set('date', route.filters.date);
      }
      if (route.filters.time && route.filters.time !== 'any') {
        params.set('time', route.filters.time);
      }
      const query = params.toString();
      return query ? `#/schedule?${query}` : '#/schedule';
    }
    case 'class':
      return `#/class/${encodeURIComponent(route.id)}`;
    case 'bookings':
      return '#/bookings';
    case 'contacts':
      return '#/contacts';
    case 'confirmation':
      return route.bookingId
        ? `#/confirmation?id=${encodeURIComponent(route.bookingId)}`
        : '#/confirmation';
  }
}

export function getRouteKey(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return 'home';
    case 'schedule':
      return 'schedule';
    case 'class':
      return `class:${route.id}`;
    case 'bookings':
      return 'bookings';
    case 'contacts':
      return 'contacts';
    case 'confirmation':
      return `confirmation:${route.bookingId ?? 'latest'}`;
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(window.location.hash),
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute, options?: { scrollTop?: boolean }) => {
    const nextHash = buildHashRoute(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(next);
    }
    if (options?.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { route, routeKey: getRouteKey(route), navigate };
}
