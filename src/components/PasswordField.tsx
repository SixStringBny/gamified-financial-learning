import { useId, useState } from 'react'
import { EyeIcon } from './EyeIcon'

interface PasswordFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  autoComplete: 'current-password' | 'new-password'
  placeholder?: string
  helper?: string
  error?: string
  /** Extra id to describe the input with, such as a page-level error. */
  describedBy?: string
}

export function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  placeholder = 'Password',
  helper,
  error,
  describedBy
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const id = useId()
  const helperId = `${id}-helper`
  const errorId = `${id}-error`
  const describedByIds = [helper ? helperId : null, error ? errorId : null, describedBy]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="field field--password">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className="field__control">
        <input
          id={id}
          className="field__input"
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={describedByIds || undefined}
        />
        <button
          type="button"
          className="field__reveal"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          <EyeIcon size={20} open={visible} />
        </button>
      </div>
      {helper && !error && (
        <span className="field__helper" id={helperId}>
          {helper}
        </span>
      )}
      {error && (
        <span className="field__error" id={errorId}>
          {error}
        </span>
      )}
    </div>
  )
}
