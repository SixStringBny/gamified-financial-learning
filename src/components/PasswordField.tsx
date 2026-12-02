import { useId, useState } from 'react'
import { EyeIcon } from './EyeIcon'

interface PasswordFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  autoComplete: 'current-password' | 'new-password'
  placeholder?: string
  errorId?: string
}

export function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  placeholder = 'Password',
  errorId
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const id = useId()
  return (
    <div className="field field--password">
      <label className="visually-hidden" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="field__input"
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-describedby={errorId}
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
  )
}
