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
      <h1 className="auth__title">Sign-In</h1>
      <form className="auth__form" onSubmit={submit} noValidate>
        <label className="visually-hidden" htmlFor="login-username">
          Username
        </label>
        <input
          id="login-username"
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
          autoComplete="current-password"
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn--gold btn--block auth__submit" disabled={busy}>
          {busy ? 'Logging in\u2026' : 'Login!'}
        </button>
      </form>

      <button type="button" className="auth__demo" onClick={demo} disabled={busy}>
        Try the demo
      </button>

      <p className="auth__switch">
        No Login?{' '}
        <Link to="/signup" className="auth__switch-link">
          Sign up Now!
        </Link>
      </p>
    </AuthShell>
  )
}
