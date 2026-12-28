import type { DateBucket, GymClassItem } from '../classes/classesData';

export interface BookingRecord {
  id: string;
  classId: string;
  classTitle: string;
  trainer: string;
  hall: string;
  durationMin: number;
  price: number;
  sessionId: string;
  dateBucket: DateBucket;
  dateLabel: string;
  time: string;
  customerName: string;
  customerPhone: string;
  createdAt: string;
}

export interface BookingDraft {
  classItem: GymClassItem;
  sessionId: string;
}
