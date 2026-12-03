import type { ReactNode } from 'react'

interface QuestionCardProps {
  label: string
  children: ReactNode
  tone?: 'mint' | 'blue'
  timer?: ReactNode
}

export function QuestionCard({ label, children, tone = 'mint', timer }: QuestionCardProps) {
  return (
    <section className={`quiz-question quiz-question--${tone}`} aria-live="polite">
      <p className="quiz-question__label">{label}</p>
      <p className="quiz-question__prompt">{children}</p>
      {timer}
    </section>
  )
}
