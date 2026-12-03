import { useEffect, useState } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ProtectedRoute, ShellLayout } from './components/ShellLayout'
import { Splash } from './components/Splash'
import { useApp } from './state/AppContext'
import { LoginPage } from './pages/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { HomePage } from './pages/HomePage'
import { PlayPage } from './pages/PlayPage'
import { BadgeDetailPage } from './pages/BadgeDetailPage'
import { SettingsPage } from './pages/SettingsPage'
import { GeneralKnowledgePage } from './pages/GeneralKnowledgePage'
import { QuickTimeChoicePage } from './pages/QuickTimeChoicePage'
import { BudgetMapPage } from './pages/BudgetMapPage'
import { BudgetLevelPage } from './pages/BudgetLevelPage'

const BOOT_KEY = 'coinquest:booted'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function AppRoutes() {
  const { ready } = useApp()
  const [booting, setBooting] = useState(() => sessionStorage.getItem(BOOT_KEY) !== '1')

  useEffect(() => {
    if (!ready || !booting) return
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(BOOT_KEY, '1')
      } catch {
        // Private mode can block sessionStorage; the splash still clears.
      }
      setBooting(false)
    }, 1100)
    return () => window.clearTimeout(timer)
  }, [ready, booting])

  if (!ready || booting) return <Splash variant="green" />

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route
          element={
            <ProtectedRoute>
              <ShellLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<HomePage />} />
          <Route path="/play" element={<PlayPage />} />
          <Route path="/badges/:badgeId" element={<BadgeDetailPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/play/general-knowledge" element={<GeneralKnowledgePage />} />
          <Route path="/play/quick-time-choice" element={<QuickTimeChoicePage />} />
          <Route path="/budget" element={<BudgetMapPage />} />
          <Route path="/budget/:levelId" element={<BudgetLevelPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  )
}
