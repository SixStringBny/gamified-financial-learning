import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'

const PARTICLES = Array.from({ length: 24 }, (_, index) => {
  const spread = (index / 23 - 0.5) * 2
  return {
    x: spread * 150,
    y: 40 + ((index * 37) % 140),
    rotate: (index * 47) % 360,
    delay: (index % 6) * 24,
    colour: ['var(--primary)', 'var(--mint)', 'var(--amber)', 'var(--focus)'][index % 4]
  }
})

function reducedMotionActive(): boolean {
  if (typeof window === 'undefined') return false
  return (
    document.documentElement.dataset.motion === 'reduce' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * One short, non-blocking confetti burst for a level-up or new badge. It is
 * decorative, aria-hidden, pointer-events none, and never rendered under
 * reduced motion or after the burst has finished.
 */
export function Confetti({ active }: { active: boolean }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!active || reducedMotionActive()) {
      setVisible(false)
      return
    }
    setVisible(true)
    const timer = window.setTimeout(() => setVisible(false), 1300)
    return () => window.clearTimeout(timer)
  }, [active])

  if (!visible) return null

  return (
    <div className="confetti" aria-hidden="true">
      {PARTICLES.map((particle, index) => (
        <span
          key={index}
          className="confetti__piece"
          style={
            {
              '--confetti-x': `${particle.x}px`,
              '--confetti-y': `${particle.y}px`,
              '--confetti-rotate': `${particle.rotate}deg`,
              '--confetti-delay': `${particle.delay}ms`,
              background: particle.colour
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
