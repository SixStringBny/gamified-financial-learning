import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../state/AppContext'
import { playSound } from '../lib/sound'
import { Sheet } from './Sheet'
import { ChevronRightIcon, PlusIcon, SettingsIcon, UserIcon } from './Icons'

const LOCATIONS = ['Cape Town', 'Johannesburg', 'Durban', 'Pretoria', 'Gqeberha', 'Remote']
const DESKTOP_QUERY = '(min-width: 768px)'

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches
  )

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY)
    const update = () => setIsDesktop(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return isDesktop
}

interface ProfileMenuProps {
  open: boolean
  onClose: () => void
}

export function ProfileMenu({ open, onClose }: ProfileMenuProps) {
  const { account, level, updateProfile, logout } = useApp()
  const navigate = useNavigate()
  const isDesktop = useIsDesktop()
  const panelRef = useRef<HTMLDivElement>(null)
  const firstActionRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const [locationOpen, setLocationOpen] = useState(false)
  const [statusOpen, setStatusOpen] = useState(false)
  const [locationDraft, setLocationDraft] = useState('')
  const [statusDraft, setStatusDraft] = useState('')

  useEffect(() => {
    if (!open || !isDesktop) return
    previousFocus.current = document.activeElement as HTMLElement | null
    firstActionRef.current?.focus()

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Element | null
      if (target?.closest('[data-profile-trigger]')) return
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) onClose()
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      previousFocus.current?.focus()
      previousFocus.current = null
    }
  }, [open, isDesktop, onClose])

  if (!account) return null

  const openLocation = () => {
    setLocationDraft(account.profile.location)
    setLocationOpen(true)
    onClose()
  }

  const openStatus = () => {
    setStatusDraft(account.profile.status)
    setStatusOpen(true)
    onClose()
  }

  const goTo = (path: string) => {
    onClose()
    navigate(path)
  }

  const panel = (
    <>
      <div className="profile-menu__head">
        <span className="profile-menu__avatar" aria-hidden="true">
          <UserIcon size={30} />
        </span>
        <div>
          <p className="profile-menu__name">{account.username}</p>
          <p className="profile-menu__level">
            Level {level.level} · {account.profile.location || 'Location not set'}
          </p>
        </div>
      </div>

      <button
        type="button"
        ref={firstActionRef}
        role="switch"
        aria-checked={account.profile.available}
        className="profile-menu__row"
        onClick={() => {
          updateProfile({ available: !account.profile.available })
          playSound('tap')
        }}
      >
        <span>
          Available
          <small>{account.profile.available ? 'Shown as available' : 'Shown as unavailable'}</small>
        </span>
        <span className={`toggle ${account.profile.available ? 'is-on' : ''}`} aria-hidden="true">
          <span />
        </span>
      </button>

      <button type="button" className="profile-menu__row" onClick={openLocation}>
        <span>
          Work location
          <small>{account.profile.location || 'Not set'}</small>
        </span>
        <ChevronRightIcon size={18} />
      </button>

      <button type="button" className="profile-menu__row" onClick={openStatus}>
        <span>
          Status message
          <small>{account.profile.status || 'Not set'}</small>
        </span>
        <ChevronRightIcon size={18} />
      </button>

      <button type="button" className="profile-menu__row" onClick={() => goTo('/settings')}>
        <span>
          Settings
          <small>Profile, preferences and account</small>
        </span>
        <SettingsIcon size={18} />
      </button>

      <div className="profile-menu__divider" />

      <button
        type="button"
        className="profile-menu__row profile-menu__row--add"
        onClick={() => goTo('/signup?add=1')}
      >
        <PlusIcon size={20} strokeWidth={2.2} />
        <span>Add account</span>
      </button>

      <button
        type="button"
        className="profile-menu__row profile-menu__row--danger"
        onClick={() => {
          logout()
          onClose()
          navigate('/login', { replace: true })
        }}
      >
        <span>Sign out</span>
      </button>
    </>
  )

  return (
    <>
      {isDesktop && open && (
        <div className="profile-menu" ref={panelRef} role="dialog" aria-label="Profile menu">
          {panel}
        </div>
      )}

      {!isDesktop && (
        <Sheet open={open} title="Profile" onClose={onClose}>
          {panel}
        </Sheet>
      )}

      <Sheet open={locationOpen} title="Set work location" onClose={() => setLocationOpen(false)}>
        <div className="chip-row">
          {LOCATIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={`chip ${locationDraft === option ? 'is-selected' : ''}`}
              aria-pressed={locationDraft === option}
              onClick={() => setLocationDraft(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <label className="field">
          <span className="field__label">Or type a location</span>
          <input
            className="field__input"
            value={locationDraft}
            maxLength={40}
            onChange={(event) => setLocationDraft(event.target.value)}
            placeholder="e.g. Stellenbosch"
          />
        </label>
        <button
          type="button"
          className="btn btn--primary btn--block"
          onClick={() => {
            updateProfile({ location: locationDraft.trim() })
            setLocationOpen(false)
            playSound('tap')
          }}
        >
          Save location
        </button>
      </Sheet>

      <Sheet open={statusOpen} title="Set status message" onClose={() => setStatusOpen(false)}>
        <label className="field">
          <span className="field__label">Status ({statusDraft.length}/60)</span>
          <textarea
            className="field__input field__input--textarea"
            value={statusDraft}
            maxLength={60}
            rows={3}
            onChange={(event) => setStatusDraft(event.target.value)}
            placeholder="What are you working towards?"
          />
        </label>
        <button
          type="button"
          className="btn btn--primary btn--block"
          onClick={() => {
            updateProfile({ status: statusDraft.trim().slice(0, 60) })
            setStatusOpen(false)
            playSound('tap')
          }}
        >
          Save status
        </button>
      </Sheet>
    </>
  )
}
