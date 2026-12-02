import { Coin } from './Coin'

interface SplashProps {
  variant: 'green' | 'purple'
  onSkip?: () => void
  label?: string
}

export function Splash({ variant, onSkip, label = 'Loading CoinQuest' }: SplashProps) {
  const content = (
    <>
      <div className="splash__coin">
        <svg className="splash__ring" viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="110" cy="110" r="100" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="16" />
          <circle
            cx="110"
            cy="110"
            r="100"
            fill="none"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="16"
            strokeDasharray="120 508"
            strokeLinecap="round"
            className="splash__ring-arc"
          />
        </svg>
        <Coin size={148} />
      </div>
      <p className="splash__label">{label}</p>
    </>
  )

  if (onSkip) {
    return (
      <button
        type="button"
        className={`splash splash--${variant} splash--button`}
        onClick={onSkip}
        aria-label="Skip transition"
      >
        {content}
      </button>
    )
  }

  return (
    <div className={`splash splash--${variant}`} role="status" aria-live="polite" aria-label={label}>
      {content}
    </div>
  )
}
