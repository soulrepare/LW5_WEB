# Еталон — онлайн-бронювання занять у спортзалі (Лаб 5 · Частина 1)

Основа фронтенду на **React + TypeScript + Vite**, побудована безпосередньо за дизайн-системою з лабораторної роботи 4. Між макетом і кодом немає розриву: усі кольори, відступи, радіуси, розміри та кеглі винесено в один файл CSS-змінних [`src/styles/tokens.css`](src/styles/tokens.css).

## Посилання на макет Figma

- **Figma (Лаб 4):** [Еталон — Лаб 4 — Дизайн-система](https://www.figma.com/design/kOXDcXdm71HOXBSWSLi4RK/)

## Команда запуску

```bash
npm install
npm run dev
```

Додаткові команди:

```bash
npm run build        # перевірка TypeScript та збірка production-версії
npm run preview      # локальний перегляд зібраного dist/
npm run lint:tokens  # перевірка, що поза tokens.css немає хардкоду кольорів, відступів, радіусів і кеглів
```

*(На Windows PowerShell за обмеженої Execution Policy можна запускати через `npm.cmd`.)*

## Що зроблено

- **Дизайн-токени ([`src/styles/tokens.css`](src/styles/tokens.css)):**
  - **1 · Primitives** — **72** змінні (чиста чорно-біла монохромна палітра, шкали відступів, радіусів, розмірів, кеглів і висот рядків для **13** текстових стилів `Vollkorn`).
  - **2 · Semantic** — **53** змінні з режимами **`light`** і **`dark`**, які посилаються на первинні.
  - **3 · Component** — **112** змінних компонентів (`button`, `input`, `checkbox`, `chip`, `tag`, `card`, `alert`, `modal`, `nav`, `tabbar`, `footer`, `skeleton`, `empty`), які посилаються на семантичні.
  - Перемикання теми виконується **одним атрибутом** `data-theme="light" | "dark"` на `<html>` через перемикач **`ThemeToggle`** у шапці (із збереженням у `localStorage`).
  - Автоматичний аудит `npm run lint:tokens` підтверджує: **0** захардкоджених кольорів, відступів, радіусів і кеглів поза `src/styles/tokens.css`.
- **Компоненти з бібліотеки Лаб 4** (окремі файли, іменований експорт, назви збігаються з макетом, варіанти через props):
  - `Logo` (`src/shared/ui/Logo/Logo.tsx`) — векторна гантель (`currentColor`, чорна у Light / біла у Dark) + `Еталон` на `Vollkorn`. Використовується у **двох місцях**: `Header` і `Footer`.
  - `Button` (`src/shared/ui/Button/Button.tsx`) — варіанти `primary | secondary | ghost`, стани default / hover / `:focus-visible` (видиме кільце `2 px`) / active / disabled; приймає `children`.
  - `Input` (`src/shared/ui/Input/Input.tsx`) — стани default / hover / `:focus-visible` / error / disabled, пов’язані `<label>` і `aria-describedby`.
  - `Select` (`src/shared/ui/Select/Select.tsx`) — доступний нативний `<select>` зі станами default / hover / `:focus-visible` / disabled.
  - `Tag` (`src/shared/ui/Tag/Tag.tsx`) — види `neutral | brand | success | warning | danger`.
  - `Header`, `Footer`, `TabBar` (`src/shared/layout/`).
  - `ClassCard` (`src/features/classes/ClassCard.tsx`) — варіанти `grid | row`, **іменований слот `media`** та `children` (відповідає слоту `Media` у Figma).
  - `Step` (`src/features/onboarding/Step.tsx`).
- **Шапка й перший екран (`HomePage`):** зверстані за макетом на **1440 px** (`scrollWidth === 1440`, висота `1760 px` vs `1759 px` у Figma) і **360 px** (`scrollWidth === 360`, без горизонтального скролу), з реальними українськими текстами та оригінальними фотографіями з `LW3`.
- **Чого свідомо не робили (частина 2 / Лаб 6):** підключення даних із сервера, решта екранів (`Schedule`, `Class`, `Confirmation`, модалки), деплой.

## Структура репозиторію (змішана: спільні блоки + фічі)

```text
src/
├── app/                 # Коренева композиція App
├── styles/              # tokens.css (3 рівні змінних) та reset.css
├── assets/images/       # Оригінальні фотографії з LW3
├── shared/
│   ├── ui/              # Logo, Button, Input, Select, Tag
│   └── layout/          # Header, Footer, TabBar
└── features/
    ├── theme/           # useTheme (data-theme), ThemeToggle
    ├── booking/         # QuickSearch
    ├── classes/         # ClassCard (media slot), PopularClasses, classesData
    ├── onboarding/      # Step, HowItWorks, stepsData
    └── home/            # HomePage (1440 px / 360 px)
scripts/
└── check-tokens.mjs     # Автоматична перевірка відсутності хардкоду
docs/comparison/         # Знімки порівняння макета й реалізації
```

## Доказ відповідності (Макет Figma vs Реалізація React)

### Десктоп — 1440 px

![Порівняння Desktop: Figma і React](docs/comparison/desktop-compare.png)

### Мобільна версія — 360 px

![Порівняння Mobile: Figma і React](docs/comparison/mobile-compare.png)

### Темна тема (перемикання `data-theme="dark"` кнопкою у шапці)

| Desktop Dark (1440 px) | Mobile Dark (360 px) |
| --- | --- |
| ![Desktop Dark](docs/comparison/react-desktop-dark.png) | ![Mobile Dark](docs/comparison/react-mobile-dark.png) |

### Де ми свідомо відійшли від макета і чому

У шапці додано перемикач теми `Light / Dark`, якого не було у статичному макеті Лаб 4, щоб тема перемикалася зміною одного атрибута `data-theme` на кореневому елементі `<html>` без перемальовування компонентів. У мобільній версії відображено всі 4 картки популярних занять (замість 3 у прикладі `Home / Mobile`) і використано нативні HTML-елементи `<select>` та `<button>` із тонкою лінією `border-top` у підвалі для кращої доступності, семантики й однакового переліку даних між десктопом і телефоном.

## Швидкий сценарій для захисту (3 хв)

1. **Перемикання теми:** натиснути кнопку **«Темна / Світла»** у шапці → в DevTools видно зміну `<html data-theme="light">` ↔ `<html data-theme="dark">`.
2. **Файл токенів:** відкрити [`src/styles/tokens.css`](src/styles/tokens.css) → змінити один рядок (наприклад `--color-neutral-900`) і показати, що оновився весь інтерфейс; запустити `npm run lint:tokens`.
3. **Один компонент у двох місцях:** `Logo` у `Header` і `Footer` (або `Button` у `QuickSearch` і `PopularClasses` / `Tag` у всіх 4 `ClassCard`).
4. **Мобільна ширина:** звузити вікно до **360 px** → фото переходить над заголовок, селекти стають у стовпчик, картки — в одну колонку, з’являється нижній `TabBar` (`min-height: 44px`).
