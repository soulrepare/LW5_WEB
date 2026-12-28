import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button, Select } from '../../shared/ui';
import type { SelectOption } from '../../shared/ui';
import './QuickSearch.css';

const CLASS_TYPES: SelectOption[] = [
  { value: 'all', label: 'Усі напрями' },
  { value: 'yoga', label: 'Йога' },
  { value: 'crossfit', label: 'Кросфіт' },
  { value: 'swimming', label: 'Плавання' },
  { value: 'gym', label: 'Тренажерна зона' },
  { value: 'pilates', label: 'Пілатес' },
];

const DATES: SelectOption[] = [
  { value: 'today', label: 'Сьогодні' },
  { value: 'tomorrow', label: 'Завтра' },
  { value: 'week', label: 'Цей тиждень' },
];

const TIMES: SelectOption[] = [
  { value: 'any', label: 'Будь-який' },
  { value: 'morning', label: 'Ранок (07:00–12:00)' },
  { value: 'day', label: 'День (12:00–17:00)' },
  { value: 'evening', label: 'Вечір (17:00–22:00)' },
];

export interface QuickSearchProps {
  onSearch?: (filters: { type: string; date: string; time: string }) => void;
}

export function QuickSearch({ onSearch }: QuickSearchProps) {
  const [type, setType] = useState('yoga');
  const [date, setDate] = useState('today');
  const [time, setTime] = useState('any');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (onSearch) {
      onSearch({ type, date, time });
      return;
    }
    const target = document.getElementById('popular-classes');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <form
      className="quick-search"
      onSubmit={handleSubmit}
      aria-label="Швидкий пошук заняття"
    >
      <div className="quick-search__selects">
        <Select
          label="Тип заняття"
          value={type}
          onChange={(e) => setType(e.target.value)}
          options={CLASS_TYPES}
        />
        <Select
          label="Дата"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          options={DATES}
        />
        <Select
          label="Час"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          options={TIMES}
        />
      </div>
      <Button type="submit" variant="primary" fullWidth>
        Знайти заняття
      </Button>
    </form>
  );
}
