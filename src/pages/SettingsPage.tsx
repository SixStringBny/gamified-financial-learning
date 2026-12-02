import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { PasswordField } from '../components/PasswordField'
import { Sheet } from '../components/Sheet'
import { Toast } from '../components/Toast'
import { APP_VERSION, REPO_URL } from '../data/content'
import { useApp } from '../state/AppContext'
import { playSound } from '../lib/sound'

type ConfirmKind = 'reset' | 'restore' | 'logout' | 'delete' | null

const LOCATIONS = ['Cape Town', 'Johannesburg', 'Durban', 'Pretoria', 'Gqeberha', 'Remote']

export function SettingsPage() {
  const {
    account,
    prefs,
    updateProfile,
    updateUsername,
    changePassword,
    resetCurrentProgress,
    restoreDemo,
    deleteCurrentAccount,
    logout,
    setSound
  } = useApp()
  const navigate = useNavigate()
  const [usernameOpen, setUsernameOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [locationOpen, setLocationOpen] = useState(false)
  const [statusOpen, setStatusOpen] = useState(false)
  const [confirm, setConfirm] = useState<ConfirmKind>(null)
  const [toast, setToast] = useState<string | null>(null)

  const [usernameDraft, setUsernameDraft] = useState(account?.username ?? '')
  const [usernameError, setUsernameError] = useState<string | null>(null)
  const [currentPassword, setCurrentPassword] = useState('')
  const [nextPassword, setNextPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [locationDraft, setLocationDraft] = useState(account?.profile.location ?? '')
  const [statusDraft, setStatusDraft] = useState(account?.profile.status ?? '')

  if (!account) return null
  const isDemo = account.usernameLower === 'demo'

  async function saveUsername() {
    setUsernameError(null)
    const message = await updateUsername(usernameDraft)
    if (message) {
      setUsernameError(message)
      playSound('wrong')
      return
    }
    setUsernameOpen(false)
    setToast('Username updated.')
    playSound('correct')
  }

  async function savePassword() {
    setPasswordError(null)
    if (nextPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.')
      return
    }
    const message = await changePassword(currentPassword, nextPassword)
    if (message) {
      setPasswordError(message)
      playSound('wrong')
      return
    }
    setPasswordOpen(false)
    setCurrentPassword('')
    setNextPassword('')
    setConfirmPassword('')
    setToast('Password updated.')
    playSound('correct')
  }

  function runConfirm() {
    if (confirm === 'reset') {
      resetCurrentProgress()
      setToast('Progress reset. Level 1 starts now.')
      playSound('tap')
    }
    if (confirm === 'restore') {
      restoreDemo()
      setToast('Demo data restored.')
      playSound('level')
    }
    if (confirm === 'logout') {
      logout()
      navigate('/login', { replace: true })
    }
    if (confirm === 'delete') {
      deleteCurrentAccount()
      navigate('/', { replace: true })
    }
    setConfirm(null)
  }

  return (
    <div className="page settings">
      <h1 className="page-title">Settings</h1>

      <section className="settings__section" aria-labelledby="profile-settings">
        <h2 id="profile-settings">Profile</h2>
        <button type="button" className="settings__row" onClick={() => setUsernameOpen(true)}>
          <span>
            Username
            <small>{account.username}</small>
          </span>
          <span aria-hidden="true">&rsaquo;</span>
        </button>
        <button type="button" className="settings__row" onClick={() => setPasswordOpen(true)}>
          <span>Change password</span>
          <span aria-hidden="true">&rsaquo;</span>
        </button>
        <button
          type="button"
          className="settings__row"
          onClick={() => {
            setLocationDraft(account.profile.location)
            setLocationOpen(true)
          }}
        >
          <span>
            Work location
            <small>{account.profile.location || 'Not set'}</small>
          </span>
          <span aria-hidden="true">&rsaquo;</span>
        </button>
        <button
          type="button"
          className="settings__row"
          onClick={() => {
            setStatusDraft(account.profile.status)
            setStatusOpen(true)
          }}
        >
          <span>
            Status message
            <small>{account.profile.status || 'Not set'}</small>
          </span>
          <span aria-hidden="true">&rsaquo;</span>
        </button>
      </section>

      <section className="settings__section" aria-labelledby="preference-settings">
        <h2 id="preference-settings">Preferences</h2>
        <button
          type="button"
          className="settings__row"
          role="switch"
          aria-checked={prefs.sound}
          onClick={() => {
            setSound(!prefs.sound)
            playSound('tap')
          }}
        >
          <span>
            Sound effects
            <small>{prefs.sound ? 'On' : 'Off'}</small>
          </span>
          <span className={`toggle ${prefs.sound ? 'is-on' : ''}`} aria-hidden="true">
            <span />
          </span>
        </button>
        <p className="settings__note">Install CoinQuest from your browser menu to use it offline.</p>
      </section>

      <section className="settings__section" aria-labelledby="progress-settings">
        <h2 id="progress-settings">Progress</h2>
        <button type="button" className="settings__row" onClick={() => setConfirm('reset')}>
          <span>
            Reset progress
            <small>Clears XP, badges, streak and scores</small>
          </span>
        </button>
        {isDemo && (
          <button type="button" className="settings__row" onClick={() => setConfirm('restore')}>
            <span>
              Restore demo data
              <small>Returns the demo account to its starting state</small>
            </span>
          </button>
        )}
      </section>

      <section className="settings__section" aria-labelledby="account-settings">
        <h2 id="account-settings">Account</h2>
        <button type="button" className="settings__row" onClick={() => setConfirm('logout')}>
          <span>Sign out</span>
        </button>
        <button type="button" className="settings__row settings__row--danger" onClick={() => setConfirm('delete')}>
          <span>
            Delete account
            <small>This cannot be undone</small>
          </span>
        </button>
      </section>

      <section className="settings__section settings__about" aria-labelledby="about-settings">
        <h2 id="about-settings">About</h2>
        <p>
          CoinQuest v{APP_VERSION}. An educational prototype, not financial advice. All data stays on this device;
          local accounts are not secure.
        </p>
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          View the project on GitHub
        </a>
        <Link to="/">Back to home</Link>
      </section>

      <Sheet open={usernameOpen} title="Edit username" onClose={() => setUsernameOpen(false)}>
        <label className="field">
          <span className="field__label">Username</span>
          <input
            className="field__input"
            value={usernameDraft}
            onChange={(event) => setUsernameDraft(event.target.value)}
            autoCapitalize="none"
            spellCheck={false}
            maxLength={20}
          />
        </label>
        {usernameError && (
          <p className="form-error" role="alert">
            {usernameError}
          </p>
        )}
        <button type="button" className="btn btn--primary btn--block" onClick={saveUsername}>
          Save username
        </button>
      </Sheet>

      <Sheet open={passwordOpen} title="Change password" onClose={() => setPasswordOpen(false)}>
        <PasswordField
          label="Current password"
          value={currentPassword}
          onChange={setCurrentPassword}
          autoComplete="current-password"
          placeholder="Current password"
        />
        <PasswordField
          label="New password"
          value={nextPassword}
          onChange={setNextPassword}
          autoComplete="new-password"
          placeholder="New password"
        />
        <PasswordField
          label="Confirm new password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          autoComplete="new-password"
          placeholder="Confirm new password"
        />
        {passwordError && (
          <p className="form-error" role="alert">
            {passwordError}
          </p>
        )}
        <button type="button" className="btn btn--primary btn--block" onClick={savePassword}>
          Update password
        </button>
      </Sheet>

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

      <ConfirmDialog
        open={confirm !== null}
        title={
          confirm === 'reset'
            ? 'Reset progress?'
            : confirm === 'restore'
              ? 'Restore demo data?'
              : confirm === 'logout'
                ? 'Sign out?'
                : 'Delete account?'
        }
        message={
          confirm === 'reset'
            ? 'Your XP, level, streak, badges and scores will be cleared. Your profile stays.'
            : confirm === 'restore'
              ? 'The demo account will return to its starting level, streak and badges.'
              : confirm === 'logout'
                ? 'Your progress stays on this device. You can sign back in anytime.'
                : 'This permanently removes the account from this device. There is no undo.'
        }
        confirmLabel={
          confirm === 'reset'
            ? 'Reset progress'
            : confirm === 'restore'
              ? 'Restore demo'
              : confirm === 'logout'
                ? 'Sign out'
                : 'Delete account'
        }
        destructive={confirm === 'delete'}
        requireText={confirm === 'delete' ? account.username : undefined}
        onConfirm={runConfirm}
        onClose={() => setConfirm(null)}
      />

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  )
}
