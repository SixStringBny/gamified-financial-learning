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
      <h1 className="auth__title">{addMode ? 'Add account' : 'Make an account'}</h1>
      <form className="auth__form" onSubmit={submit} noValidate>
        <label className="visually-hidden" htmlFor="signup-username">
          Username
        </label>
        <input
          id="signup-username"
          className="field__input"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Username"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
        />
        <PasswordField
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
        />
        <PasswordField
          label="Confirm password"
          value={confirm}
          onChange={setConfirm}
          autoComplete="new-password"
          placeholder="Confirm password"
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn--gold btn--block auth__submit" disabled={busy}>
          {busy ? 'Creating\u2026' : 'Do It!'}
        </button>
      </form>
      <p className="auth__tagline">Start your financial journey</p>
      <p className="auth__footnote">
        Educational prototype. Not financial advice. Everything stays on this device; local accounts are not secure.
      </p>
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
