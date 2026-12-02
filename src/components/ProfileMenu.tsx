import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../state/AppContext'
import { playSound } from '../lib/sound'
import { Sheet } from './Sheet'
import { PlusIcon, UserIcon } from './Icons'

const LOCATIONS = ['Cape Town', 'Johannesburg', 'Durban', 'Pretoria', 'Gqeberha', 'Remote']

interface ProfileMenuProps {
  open: boolean
  onClose: () => void
}

export function ProfileMenu({ open, onClose }: ProfileMenuProps) {
  const { account, level, updateProfile } = useApp()
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  const [locationOpen, setLocationOpen] = useState(false)
  const [statusOpen, setStatusOpen] = useState(false)
  const [locationDraft, setLocationDraft] = useState('')
  const [statusDraft, setStatusDraft] = useState('')

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Element | null
      if (target?.closest('[data-profile-trigger]')) return
      if (ref.current && !ref.current.contains(event.target as Node)) onClose()
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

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

  const saveLocation = () => {
    updateProfile({ location: locationDraft.trim() })
    setLocationOpen(false)
    playSound('tap')
  }

  const saveStatus = () => {
    updateProfile({ status: statusDraft.trim().slice(0, 60) })
    setStatusOpen(false)
    playSound('tap')
  }

  return (
    <>
      {open && (
        <div className="profile-menu" ref={ref} role="menu" aria-label="Profile menu">
          <div className="profile-menu__head">
            <span className="profile-menu__avatar" aria-hidden="true">
              <UserIcon size={34} />
            </span>
            <div>
              <p className="profile-menu__name">{account.username}</p>
              <p className="profile-menu__level">Level {level.level}</p>
            </div>
          </div>
          <button
            type="button"
            role="menuitemcheckbox"
            aria-checked={account.profile.available}
            className="profile-menu__row"
            onClick={() => {
              updateProfile({ available: !account.profile.available })
              playSound('tap')
            }}
          >
            <span>Available</span>
            <span className={`status-dot ${account.profile.available ? 'is-on' : ''}`} aria-hidden="true" />
          </button>
          <button type="button" role="menuitem" className="profile-menu__row" onClick={openLocation}>
            <span>Set Work Location</span>
            <span className="status-dot" aria-hidden="true" />
          </button>
          <button type="button" role="menuitem" className="profile-menu__row" onClick={openStatus}>
            <span>Set status message</span>
            <span className="status-dot" aria-hidden="true" />
          </button>
          <button
            type="button"
            role="menuitem"
            className="profile-menu__row"
            onClick={() => {
              onClose()
              navigate('/settings')
            }}
          >
            <span>Settings</span>
            <span className="status-dot" aria-hidden="true" />
          </button>
          <div className="profile-menu__divider" />
          <button
            type="button"
            role="menuitem"
            className="profile-menu__row profile-menu__row--add"
            onClick={() => {
              onClose()
              navigate('/signup?add=1')
            }}
          >
            <PlusIcon size={22} strokeWidth={2.4} />
            <span>Add Account</span>
          </button>
        </div>
      )}

      <Sheet open={locationOpen} title="Set Work Location" onClose={() => setLocationOpen(false)}>
        <div className="chip-row">
          {LOCATIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={`chip ${locationDraft === option ? 'is-selected' : ''}`}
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
        <button type="button" className="btn btn--primary btn--block" onClick={saveLocation}>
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
        <button type="button" className="btn btn--primary btn--block" onClick={saveStatus}>
          Save status
        </button>
      </Sheet>
    </>
  )
}
