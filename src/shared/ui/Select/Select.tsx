import { useId } from 'react';
import type { SelectHTMLAttributes } from 'react';
import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
}

/** Matches Figma component: Select (02 Components). States: Default, Hover, Focus, Disabled. */
export function Select({
  label,
  options,
  id,
  className = '',
  disabled,
  ...rest
}: SelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div className={`select-field ${className}`.trim()}>
      <label className="select-field__label" htmlFor={selectId}>
        {label}
      </label>
      <div className="select-field__wrap">
        <select
          id={selectId}
          className="select-field__control"
          disabled={disabled}
          {...rest}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <svg
          className="select-field__chevron"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="m6 9 6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
