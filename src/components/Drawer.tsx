import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { CloseIcon } from './Icons'

interface DrawerProps {
  open: boolean
  onClose: () => void
}

const LINKS = [
  { label: 'Homepage', path: '/' },
  { label: 'General Knowledge', path: '/play/general-knowledge' },
  { label: 'QTC', path: '/play/quick-time-choice' },
  { label: 'Budget Testing', path: '/budget' }
]

export function Drawer({ open, onClose }: DrawerProps) {
  const navigate = useNavigate()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="drawer-dialog"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <nav className="drawer" aria-label="Main menu">
        <div className="drawer__head">
          <span className="drawer__brand">Menu</span>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close menu">
            <CloseIcon size={22} />
          </button>
        </div>
        <ul className="drawer__links">
          {LINKS.map((link) => (
            <li key={link.path}>
              <button
                type="button"
                className="drawer__link"
                onClick={() => {
                  onClose()
                  navigate(link.path)
                }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </dialog>
  )
}
