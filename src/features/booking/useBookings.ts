import { useCallback, useEffect, useState } from 'react';
import type { BookingRecord } from './bookingTypes';

const STORAGE_KEY = 'etalon-bookings';

function loadBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BookingRecord[]) : [];
  } catch {
    return [];
  }
}

export function useBookings() {
  const [bookings, setBookings] = useState<BookingRecord[]>(loadBookings);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota or private mode failures
    }
  }, [bookings]);

  const addBooking = useCallback(
    (entry: Omit<BookingRecord, 'id' | 'createdAt'>): BookingRecord => {
      const code = Math.random().toString(36).slice(2, 6).toUpperCase();
      const record: BookingRecord = {
        ...entry,
        id: `ET-${code}`,
        createdAt: new Date().toISOString(),
      };
      setBookings((prev) => [record, ...prev]);
      return record;
    },
    [],
  );

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const getBookedCount = useCallback(
    (sessionId: string) =>
      bookings.filter((item) => item.sessionId === sessionId).length,
    [bookings],
  );

  return { bookings, addBooking, cancelBooking, getBookedCount };
}
