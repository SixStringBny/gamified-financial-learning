import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { PasswordField } from '../components/PasswordField'
import { playSound } from '../lib/sound'
import { useApp } from '../state/AppContext'

export function LoginPage() {
  const { account, login, loginDemo } = useApp()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const errorId = 'login-error'

  if (account) return <Navigate to="/" replace />

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setBusy(true)
    const message = await login(username, password)
    setBusy(false)
    if (message) {
      setError(message)
      playSound('wrong')
      return
    }
    playSound('correct')
    navigate('/', { replace: true })
  }

  async function demo() {
    setError(null)
    setBusy(true)
    const message = await loginDemo()
    setBusy(false)
    if (message) {
      setError(message)
      return
    }
    navigate('/', { replace: true })
  }

  return (
    <AuthShell variant="login">
      <h1 className="auth__title">Welcome back</h1>
      <p className="auth__subtitle">Sign in to pick up where you left off.</p>

      <form className="auth__form" onSubmit={submit} noValidate aria-busy={busy}>
        <div className="field">
          <label className="field__label" htmlFor="login-username">
            Username
          </label>
          <input
            id="login-username"
            className="field__input"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Your username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />
        </div>
        <PasswordField
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          placeholder="Your password"
          describedBy={error ? errorId : undefined}
        />

        {error && (
          <p className="form-error" id={errorId} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn--primary btn--block auth__submit" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <button type="button" className="btn btn--secondary btn--block auth__demo" onClick={demo} disabled={busy}>
        Try the demo
      </button>

      <p className="auth__switch">
        New to CoinQuest?{' '}
        <Link to="/signup" className="auth__switch-link">
          Create an account
        </Link>
      </p>
    </AuthShell>
  )
}
