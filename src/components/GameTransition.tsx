import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Splash } from './Splash'

export function GameTransition({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => setVisible(false), 800)
    return () => window.clearTimeout(timer)
  }, [visible])

  if (visible) {
    return <Splash variant="purple" label="Get ready" onSkip={() => setVisible(false)} />
  }
  return <>{children}</>
}
