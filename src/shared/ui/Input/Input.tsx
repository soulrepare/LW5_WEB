import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import './Input.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  errorText?: string;
}

/** Matches Figma component: Input (02 Components). States: Default, Hover, Focus, Disabled, Error. */
export function Input({
  label,
  helperText,
  errorText,
  id,
  className = '',
  disabled,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const noteId = `${inputId}-note`;
  const hasError = Boolean(errorText);

  return (
    <div className={`input-field ${className}`.trim()}>
      <label className="input-field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className={`input-field__control ${hasError ? 'input-field__control--error' : ''}`.trim()}
        disabled={disabled}
        aria-invalid={hasError || undefined}
        aria-describedby={helperText || errorText ? noteId : undefined}
        {...rest}
      />
      {(errorText || helperText) && (
        <span
          id={noteId}
          className={hasError ? 'input-field__error' : 'input-field__helper'}
          role={hasError ? 'alert' : undefined}
        >
          {errorText ?? helperText}
        </span>
      )}
    </div>
  );
}
