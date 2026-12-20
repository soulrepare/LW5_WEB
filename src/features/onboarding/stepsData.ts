export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export const ONBOARDING_STEPS: StepItem[] = [
  {
    number: '1',
    title: 'Оберіть заняття',
    description:
      'Перегляньте розклад і виберіть напрям: йога, кросфіт, плавання або тренажерна зона.',
  },
  {
    number: '2',
    title: 'Оберіть час',
    description:
      'Подивіться вільні місця на потрібну дату й виберіть зручний сеанс.',
  },
  {
    number: '3',
    title: 'Підтвердіть бронювання',
    description:
      'Вкажіть імʼя й телефон — підтвердження надійде одразу.',
  },
];
