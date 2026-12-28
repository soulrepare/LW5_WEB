import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import './Checkbox.css';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

/** Matches Figma component: Checkbox (02 Components). Min row height 44 px. */
export function Checkbox({
  label,
  id,
  className = '',
  checked,
  disabled,
  ...rest
}: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <label
      htmlFor={inputId}
      className={`checkbox ${disabled ? 'checkbox--disabled' : ''} ${className}`.trim()}
    >
      <input
        id={inputId}
        type="checkbox"
        className="checkbox__input"
        checked={checked}
        disabled={disabled}
        {...rest}
      />
      <span className="checkbox__box" aria-hidden="true">
        <svg className="checkbox__mark" viewBox="0 0 16 16" fill="none">
          <path
            d="m3.5 8.5 3 3 6-6.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="checkbox__label">{label}</span>
    </label>
  );
}
