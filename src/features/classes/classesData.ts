import yogaImg from '../../assets/images/yoga.png';
import crossfitImg from '../../assets/images/crossfit.jpg';
import swimmingImg from '../../assets/images/swimming.jpg';
import gymImg from '../../assets/images/gym.jpg';
import pilatesImg from '../../assets/images/pilates.jpg';
import type { TagKind } from '../../shared/ui';

export type ClassType = 'yoga' | 'crossfit' | 'swimming' | 'gym' | 'pilates';
export type ClassLevel = 'beginner' | 'all' | 'advanced';
export type DateBucket = 'today' | 'tomorrow' | 'week';
export type TimeBucket = 'morning' | 'day' | 'evening';

export interface ClassSession {
  id: string;
  dateBucket: DateBucket;
  dateLabel: string;
  time: string;
  timeBucket: TimeBucket;
  spots: number;
  hall: string;
}

export interface GymClassItem {
  id: string;
  title: string;
  type: ClassType;
  typeLabel: string;
  level: ClassLevel;
  levelLabel: string;
  durationMin: number;
  trainer: string;
  details: string;
  price: number;
  hall: string;
  description: string;
  bring: string[];
  popular: boolean;
  image: string;
  imageAlt: string;
  sessions: ClassSession[];
}

export const CLASS_TYPE_LABELS: Record<ClassType, string> = {
  yoga: 'Йога',
  crossfit: 'Кросфіт',
  swimming: 'Плавання',
  gym: 'Тренажерна зона',
  pilates: 'Пілатес',
};

export const CLASS_LEVEL_LABELS: Record<ClassLevel, string> = {
  beginner: 'Для початківців',
  all: 'Усі рівні',
  advanced: 'Середній і високий',
};

export const DATE_BUCKET_LABELS: Record<DateBucket, string> = {
  today: 'Сьогодні',
  tomorrow: 'Завтра',
  week: 'Цей тиждень',
};

export const ALL_CLASSES: GymClassItem[] = [
  {
    id: 'yoga-beginners',
    title: 'Йога для початківців',
    type: 'yoga',
    typeLabel: 'Йога',
    level: 'beginner',
    levelLabel: 'Для початківців',
    durationMin: 60,
    trainer: 'Олена Мельник',
    details: 'Тренер: Олена Мельник',
    price: 250,
    hall: 'Зал А',
    description:
      'Спокійна практика базових асан, дихальних вправ і мʼякої розтяжки. Темп підходить тим, хто приходить у зал уперше або повертається після перерви.',
    bring: [
      'Зручний еластичний одяг для руху',
      'Пляшка води без газу',
      'Килимки й блоки є в залі, можна взяти свій',
    ],
    popular: true,
    image: yogaImg,
    imageAlt: 'Групове заняття з йоги та розтяжки у залі Еталон',
    sessions: [
      {
        id: 'yoga-beg-today-1800',
        dateBucket: 'today',
        dateLabel: 'Сьогодні',
        time: '18:00',
        timeBucket: 'evening',
        spots: 6,
        hall: 'Зал А',
      },
      {
        id: 'yoga-beg-tomorrow-0900',
        dateBucket: 'tomorrow',
        dateLabel: 'Завтра',
        time: '09:00',
        timeBucket: 'morning',
        spots: 9,
        hall: 'Зал А',
      },
      {
        id: 'yoga-beg-week-1800',
        dateBucket: 'week',
        dateLabel: 'Четвер',
        time: '18:00',
        timeBucket: 'evening',
        spots: 7,
        hall: 'Зал А',
      },
    ],
  },
  {
    id: 'crossfit',
    title: 'Кросфіт',
    type: 'crossfit',
    typeLabel: 'Кросфіт',
    level: 'advanced',
    levelLabel: 'Середній і високий',
    durationMin: 45,
    trainer: 'Андрій Коваль',
    details: 'Тренер: Андрій Коваль',
    price: 300,
    hall: 'Зал Б',
    description:
      'Інтенсивне функціональне тренування з гирями, власною вагою та кардіоблоком. Тренер масштабує навантаження для кожного учасника групи.',
    bring: [
      'Кросівки з жорсткою підошвою',
      'Рушник і пляшка води',
      'За потреби рукавички для турніка',
    ],
    popular: true,
    image: crossfitImg,
    imageAlt: 'Тренування з кросфіту та гирею',
    sessions: [
      {
        id: 'crossfit-today-1900',
        dateBucket: 'today',
        dateLabel: 'Сьогодні',
        time: '19:00',
        timeBucket: 'evening',
        spots: 3,
        hall: 'Зал Б',
      },
      {
        id: 'crossfit-tomorrow-1900',
        dateBucket: 'tomorrow',
        dateLabel: 'Завтра',
        time: '19:00',
        timeBucket: 'evening',
        spots: 5,
        hall: 'Зал Б',
      },
      {
        id: 'crossfit-week-1300',
        dateBucket: 'week',
        dateLabel: 'Пʼятниця',
        time: '13:00',
        timeBucket: 'day',
        spots: 8,
        hall: 'Зал Б',
      },
    ],
  },
  {
    id: 'swimming',
    title: 'Плавання',
    type: 'swimming',
    typeLabel: 'Плавання',
    level: 'all',
    levelLabel: 'Усі рівні',
    durationMin: 60,
    trainer: 'Ірина Бойко',
    details: 'Тренер: Ірина Бойко',
    price: 280,
    hall: 'Басейн',
    description:
      'Групове плавання в 25-метровому басейні з фокусом на техніку дихання, ковзання і витривалість. Доріжки діляться за швидкістю.',
    bring: [
      'Купальник або плавки, шапочка та окуляри',
      'Гумові капці для вологої зони',
      'Рушник і засоби для душу',
    ],
    popular: true,
    image: swimmingImg,
    imageAlt: 'Плавання стилем батерфляй у басейні',
    sessions: [
      {
        id: 'swim-tomorrow-0800',
        dateBucket: 'tomorrow',
        dateLabel: 'Завтра',
        time: '08:00',
        timeBucket: 'morning',
        spots: 8,
        hall: 'Басейн',
      },
      {
        id: 'swim-today-1400',
        dateBucket: 'today',
        dateLabel: 'Сьогодні',
        time: '14:00',
        timeBucket: 'day',
        spots: 4,
        hall: 'Басейн',
      },
      {
        id: 'swim-week-0900',
        dateBucket: 'week',
        dateLabel: 'Субота',
        time: '09:00',
        timeBucket: 'morning',
        spots: 6,
        hall: 'Басейн',
      },
    ],
  },
  {
    id: 'gym-zone',
    title: 'Тренажерна зона',
    type: 'gym',
    typeLabel: 'Тренажерна зона',
    level: 'all',
    levelLabel: 'Усі рівні',
    durationMin: 60,
    trainer: 'Черговий інструктор',
    details: 'Вільний вхід з інструктором',
    price: 200,
    hall: 'Основний зал',
    description:
      'Самостійне заняття в зоні вільних ваг, силових і кардіотренажерів. На зміні завжди працює інструктор, який допоможе налаштувати обладнання.',
    bring: [
      'Чисте змінне взуття для залу',
      'Рушник для тренажерів',
      'Пляшка води',
    ],
    popular: true,
    image: gymImg,
    imageAlt: 'Світла тренажерна зона із силовими та кардіотренажерами',
    sessions: [
      {
        id: 'gym-today-1200',
        dateBucket: 'today',
        dateLabel: 'Сьогодні',
        time: '12:00',
        timeBucket: 'day',
        spots: 12,
        hall: 'Основний зал',
      },
      {
        id: 'gym-today-1600',
        dateBucket: 'today',
        dateLabel: 'Сьогодні',
        time: '16:00',
        timeBucket: 'day',
        spots: 10,
        hall: 'Основний зал',
      },
      {
        id: 'gym-tomorrow-1000',
        dateBucket: 'tomorrow',
        dateLabel: 'Завтра',
        time: '10:00',
        timeBucket: 'morning',
        spots: 14,
        hall: 'Основний зал',
      },
    ],
  },
  {
    id: 'yoga-stretch',
    title: 'Йога: розтяжка',
    type: 'yoga',
    typeLabel: 'Йога',
    level: 'all',
    levelLabel: 'Усі рівні',
    durationMin: 60,
    trainer: 'Олена Мельник',
    details: 'Тренер: Олена Мельник',
    price: 250,
    hall: 'Зал А',
    description:
      'Вечірня практика на гнучкість спини, стегон і плечового пояса. Допомагає зняти напруження після робочого дня і вирівняти поставу.',
    bring: [
      'Зручний одяг, що не сковує рухи',
      'Тепла кофта або шкарпетки на фінальне розслаблення',
      'Вода без газу',
    ],
    popular: false,
    image: yogaImg,
    imageAlt: 'Вечірнє заняття з розтяжки у спокійній залі',
    sessions: [
      {
        id: 'yoga-str-today-2000',
        dateBucket: 'today',
        dateLabel: 'Сьогодні',
        time: '20:00',
        timeBucket: 'evening',
        spots: 10,
        hall: 'Зал А',
      },
      {
        id: 'yoga-str-tomorrow-1930',
        dateBucket: 'tomorrow',
        dateLabel: 'Завтра',
        time: '19:30',
        timeBucket: 'evening',
        spots: 7,
        hall: 'Зал А',
      },
      {
        id: 'yoga-str-week-1100',
        dateBucket: 'week',
        dateLabel: 'Субота',
        time: '11:00',
        timeBucket: 'morning',
        spots: 9,
        hall: 'Зал А',
      },
    ],
  },
  {
    id: 'pilates',
    title: 'Пілатес',
    type: 'pilates',
    typeLabel: 'Пілатес',
    level: 'beginner',
    levelLabel: 'Для початківців',
    durationMin: 55,
    trainer: 'Марія Литвин',
    details: 'Тренер: Марія Литвин',
    price: 260,
    hall: 'Зал В',
    description:
      'Повільна контрольована робота з глибокими мʼязами корпусу, балансом і диханням. Підходить для відновлення та зміцнення спини.',
    bring: [
      'Обтислий зручний одяг, щоб тренер бачив лінію спини',
      'Шкарпетки з нековзною підошвою або босоніж',
      'Пляшка води',
    ],
    popular: false,
    image: pilatesImg,
    imageAlt: 'Заняття пілатесом на килимках у світлій студії',
    sessions: [
      {
        id: 'pilates-today-1730',
        dateBucket: 'today',
        dateLabel: 'Сьогодні',
        time: '17:30',
        timeBucket: 'evening',
        spots: 0,
        hall: 'Зал В',
      },
      {
        id: 'pilates-tomorrow-1000',
        dateBucket: 'tomorrow',
        dateLabel: 'Завтра',
        time: '10:00',
        timeBucket: 'morning',
        spots: 4,
        hall: 'Зал В',
      },
      {
        id: 'pilates-week-1830',
        dateBucket: 'week',
        dateLabel: 'Пʼятниця',
        time: '18:30',
        timeBucket: 'evening',
        spots: 6,
        hall: 'Зал В',
      },
    ],
  },
];

export const POPULAR_CLASSES: GymClassItem[] = ALL_CLASSES.filter(
  (item) => item.popular,
);

export function getClassById(id: string): GymClassItem | undefined {
  return ALL_CLASSES.find((item) => item.id === id);
}

export function formatSpotsTag(spots: number): { label: string; kind: TagKind } {
  if (spots <= 0) {
    return { label: 'Місць немає', kind: 'danger' };
  }
  if (spots <= 3) {
    return { label: `Вільних місць: ${spots}`, kind: 'warning' };
  }
  return { label: `Вільних місць: ${spots}`, kind: 'success' };
}

export function formatSessionMeta(session: ClassSession, durationMin: number): string {
  return `${session.dateLabel} · ${session.time} · ${durationMin} хв`;
}
