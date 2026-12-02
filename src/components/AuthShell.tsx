import type { ReactNode } from 'react'
import { Coin } from './Coin'

interface AuthShellProps {
  variant: 'login' | 'signup'
  children: ReactNode
}

export function AuthShell({ variant, children }: AuthShellProps) {
  return (
    <div className={`auth auth--${variant}`}>
      <div className="auth__backdrop" aria-hidden="true">
        <span className="auth__blob auth__blob--one" />
        <span className="auth__blob auth__blob--two" />
      </div>
      <div className="auth__hero">
        <Coin size={168} />
      </div>
      <div className="auth__panel">
        <div className="auth__panel-inner">{children}</div>
      </div>
    </div>
  )
}
