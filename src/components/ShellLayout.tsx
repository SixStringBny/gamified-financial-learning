import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useApp } from '../state/AppContext'
import { Drawer } from './Drawer'
import { MenuIcon, UserIcon } from './Icons'
import { NeedRefreshBanner } from './NeedRefreshBanner'
import { ProfileMenu } from './ProfileMenu'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { ready, account } = useApp()
  if (!ready) return null
  if (!account) return <Navigate to="/login" replace />
  return <>{children}</>
}

export function ShellLayout() {
  const { account, level } = useApp()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setDrawerOpen(false)
    setProfileOpen(false)
  }, [location.pathname])

  if (!account) return null
  const percent = Math.min(100, Math.round((level.intoLevel / level.needed) * 100))

  return (
    <div className="app-shell">
      <header className="app-header">
        <button
          type="button"
          className="icon-button app-header__menu"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          aria-expanded={drawerOpen}
        >
          <MenuIcon size={30} />
        </button>

        <div className="app-header__profile-wrap">
          <button
            type="button"
            className="app-header__profile"
            data-profile-trigger
            onClick={() => setProfileOpen((value) => !value)}
            aria-label={`Profile menu, level ${level.level}`}
            aria-expanded={profileOpen}
          >
            <UserIcon size={34} />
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
      <main className="app-main">
        <Outlet />
      </main>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <ProfileMenu open={profileOpen} onClose={() => setProfileOpen(false)} />
    </div>
  )
}
