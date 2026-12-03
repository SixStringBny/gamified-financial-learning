import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { PasswordField } from '../components/PasswordField'
import { useApp } from '../state/AppContext'
import { playSound } from '../lib/sound'

export function SignupPage() {
  const { account, signup } = useApp()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const addMode = params.get('add') === '1'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const errorId = 'signup-error'

  if (account && !addMode) return <Navigate to="/" replace />

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    if (password !== confirm) {
      setError('Passwords do not match.')
      playSound('wrong')
      return
    }
    setBusy(true)
    const message = await signup(username, password)
    setBusy(false)
    if (message) {
      setError(message)
      playSound('wrong')
      return
    }
    playSound('level')
    navigate('/', { replace: true })
  }

  return (
    <AuthShell variant="signup">
      {addMode && (
        <Link to="/" className="auth__back-link">
          Cancel and go back
        </Link>
      )}
      <h1 className="auth__title">{addMode ? 'Add account' : 'Create your account'}</h1>
      <p className="auth__subtitle">
        {addMode ? 'Add another local profile to this device.' : 'Start your financial journey.'}
      </p>

      <p className="auth__security-note" role="note">
        <strong>Your account is created in this browser.</strong> Your password is hashed on this
        device before it is stored, and nothing is sent to GitHub Pages or any server. This is a
        prototype: anyone with access to this browser profile can read or change the data.
      </p>

      <form className="auth__form" onSubmit={submit} noValidate aria-busy={busy}>
        <div className="field">
          <label className="field__label" htmlFor="signup-username">
            Username
          </label>
          <input
            id="signup-username"
            className="field__input"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Choose a username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={Boolean(error)}
            aria-describedby={`signup-username-helper${error ? ` ${errorId}` : ''}`}
          />
          <span className="field__helper" id="signup-username-helper">
            3–20 characters; letters, numbers or underscores.
          </span>
        </div>
        <PasswordField
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          placeholder="Choose a password"
          helper="At least 6 characters."
          describedBy={error ? errorId : undefined}
        />
        <PasswordField
          label="Confirm password"
          value={confirm}
          onChange={setConfirm}
          autoComplete="new-password"
          placeholder="Repeat your password"
          describedBy={error ? errorId : undefined}
        />

        {error && (
          <p className="form-error" id={errorId} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn--primary btn--block auth__submit" disabled={busy}>
          {busy ? 'Creating…' : 'Create account'}
        </button>
      </form>

      {!addMode && (
        <p className="auth__switch">
          Already have an account?{' '}
          <Link to="/login" className="auth__switch-link">
            Sign in
          </Link>
        </p>
      )}
    </AuthShell>
  )
}
