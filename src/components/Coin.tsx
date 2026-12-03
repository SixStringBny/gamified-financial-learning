import { useId } from 'react'

interface CoinProps {
  size?: number
  className?: string
  title?: string
}

export function Coin({ size = 120, className, title = 'CoinQuest rand coin' }: CoinProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <radialGradient id={`gold-${id}`} cx="36%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#ffe45c" />
          <stop offset="48%" stopColor="#ffd100" />
          <stop offset="100%" stopColor="#f0b800" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="106" r="92" fill="#b78700" opacity="0.32" />
      <circle cx="96" cy="98" r="91" fill={`url(#gold-${id})`} stroke="#d99b00" strokeWidth="2" />
      <circle cx="96" cy="98" r="75" fill="none" stroke="#d99b00" strokeWidth="2" opacity="0.8" />
      <circle cx="96" cy="98" r="64" fill="none" stroke="#e4ac00" strokeWidth="2" opacity="0.8" />
      <path d="M78 48v99M113 48v99" stroke="#d99b00" strokeWidth="3" opacity="0.85" />
      <text
        x="95"
        y="121"
        textAnchor="middle"
        fontFamily="'Inter Variable', 'Inter', system-ui, sans-serif"
        fontWeight="800"
        fontSize="86"
        fill="#c98a00"
      >
        R
      </text>
    </svg>
  )
}
