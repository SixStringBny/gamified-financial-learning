import type { Ref } from 'react'
import { CheckIcon, ClockIcon, CloseIcon } from '../Icons'

interface FeedbackPanelProps {
  title: string
  tone?: 'correct' | 'wrong' | 'timeout'
  explanation?: string
  actionLabel?: string
  onAction?: () => void
  panelRef?: Ref<HTMLDivElement>
}

export function FeedbackPanel({
  title,
  tone = 'correct',
  explanation,
  actionLabel,
  onAction,
  panelRef
}: FeedbackPanelProps) {
  return (
    <div
      ref={panelRef}
      className={`feedback feedback--${tone}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      tabIndex={-1}
    >
      <p className="feedback__title">
        {tone === 'correct' && <CheckIcon size={20} />}
        {tone === 'wrong' && <CloseIcon size={20} />}
        {tone === 'timeout' && <ClockIcon size={20} />}
        {title}
      </p>
      {explanation && <p className="feedback__copy">{explanation}</p>}
      {actionLabel && onAction && (
        <button type="button" className="btn btn--primary btn--block" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}
