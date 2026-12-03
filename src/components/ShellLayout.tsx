import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useApp } from '../state/AppContext'
import { Coin } from './Coin'
import { UserIcon } from './Icons'
import { NeedRefreshBanner } from './NeedRefreshBanner'
import { ProfileMenu } from './ProfileMenu'
import { SideRail } from './SideRail'
import { TabBar } from './TabBar'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { ready, account } = useApp()
  if (!ready) return null
  if (!account) return <Navigate to="/login" replace />
  return <>{children}</>
}

export function ShellLayout() {
  const { account, level } = useApp()
  const [profileOpen, setProfileOpen] = useState(false)
  const closeProfile = useCallback(() => setProfileOpen(false), [])
  const location = useLocation()

  useEffect(() => {
    setProfileOpen(false)
  }, [location.pathname])

  if (!account) return null
  const percent = Math.min(100, Math.round((level.intoLevel / level.needed) * 100))

  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Skip to content
      </a>

      <SideRail />

      <div className="app-shell__body">
        <header className="app-header">
          <Link to="/" className="app-header__brand" aria-label="CoinQuest home">
            <span aria-hidden="true">
              <Coin size={32} />
            </span>
            <span>CoinQuest</span>
          </Link>

          <div className="app-header__profile-wrap">
            <button
              type="button"
              className="app-header__profile"
              data-profile-trigger
              onClick={() => setProfileOpen((value) => !value)}
              aria-label={`Profile menu, level ${level.level}`}
              aria-expanded={profileOpen}
            >
              <UserIcon size={26} />
              <span className="app-header__level">Lv {level.level}</span>
              <span
                className="level-bar"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={level.needed}
                aria-valuenow={level.intoLevel}
                aria-label={`${level.intoLevel} of ${level.needed} XP to level ${level.level + 1}`}
              >
                <span className="level-bar__fill" style={{ width: `${percent}%` }} />
              </span>
            </button>
          </div>
        </header>

        <NeedRefreshBanner />
        <main id="main-content" className="app-main" tabIndex={-1}>
          <Outlet />
        </main>
      </div>

      <TabBar />
      <ProfileMenu open={profileOpen} onClose={closeProfile} />
    </div>
  )
}
