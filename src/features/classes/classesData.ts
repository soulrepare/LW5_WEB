import yogaImg from '../../assets/images/yoga.png';
import crossfitImg from '../../assets/images/crossfit.jpg';
import swimmingImg from '../../assets/images/swimming.jpg';
import gymImg from '../../assets/images/gym.jpg';
import type { TagKind } from '../../shared/ui';

export interface GymClassItem {
  id: string;
  title: string;
  meta: string;
  details: string;
  spotsLabel: string;
  spotsKind: TagKind;
  image: string;
  imageAlt: string;
}

export const POPULAR_CLASSES: GymClassItem[] = [
  {
    id: 'yoga-beginners',
    title: 'Йога для початківців',
    meta: 'Сьогодні · 18:00 · 60 хв',
    details: 'Тренер: Олена Мельник',
    spotsLabel: 'Вільних місць: 6',
    spotsKind: 'success',
    image: yogaImg,
    imageAlt: 'Групове заняття з йоги та розтяжки у залі Еталон',
  },
  {
    id: 'crossfit',
    title: 'Кросфіт',
    meta: 'Сьогодні · 19:00 · 45 хв',
    details: 'Тренер: Андрій Коваль',
    spotsLabel: 'Вільних місць: 3',
    spotsKind: 'warning',
    image: crossfitImg,
    imageAlt: 'Тренування з кросфіту та гирею',
  },
  {
    id: 'swimming',
    title: 'Плавання',
    meta: 'Завтра · 08:00 · 60 хв',
    details: 'Тренер: Ірина Бойко',
    spotsLabel: 'Вільних місць: 8',
    spotsKind: 'success',
    image: swimmingImg,
    imageAlt: 'Плавання стилем батерфляй у басейні',
  },
  {
    id: 'gym-zone',
    title: 'Тренажерна зона',
    meta: 'Сьогодні · 12:00 · 60 хв',
    details: 'Вільний вхід з інструктором',
    spotsLabel: 'Вільних місць: 12',
    spotsKind: 'success',
    image: gymImg,
    imageAlt: 'Світла тренажерна зона із силовими та кардіотренажерами',
  },
];
