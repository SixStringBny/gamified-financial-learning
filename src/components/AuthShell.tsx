import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Coin } from './Coin'

interface AuthShellProps {
  variant: 'login' | 'signup'
  children: ReactNode
}

export function AuthShell({ variant, children }: AuthShellProps) {
  return (
    <div className={`auth auth--${variant}`}>
      <aside className="auth__brand">
        <Link to="/login" className="auth__brand-link" aria-label="CoinQuest">
          <span aria-hidden="true">
            <Coin size={72} />
          </span>
          <span className="auth__brand-name">CoinQuest</span>
        </Link>
        <p className="auth__brand-copy">Money skills, learned by playing.</p>
        <p className="auth__brand-note">
          Ten-question games, a weekly streak, and a budget you can actually balance.
        </p>
      </aside>

      <main className="auth__panel">
        <div className="auth__panel-inner">
          {children}
          <p className="auth__footnote">
            Educational prototype, not financial advice. Everything stays on this device; local
            accounts are not secure.
          </p>
        </div>
      </main>
    </div>
  )
}
