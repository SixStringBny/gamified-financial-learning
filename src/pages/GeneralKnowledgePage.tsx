import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GameIntro } from '../components/GameIntro'
import { GameTransition } from '../components/GameTransition'
import { SkipIcon } from '../components/Icons'
import { QuizResult } from '../components/QuizResult'
import { FeedbackPanel } from '../components/quiz/FeedbackPanel'
import { GameTopline } from '../components/quiz/GameTopline'
import { OptionButton } from '../components/quiz/OptionButton'
import { ProgressSegments } from '../components/quiz/ProgressSegments'
import { QuestionCard } from '../components/quiz/QuestionCard'
import { GENERAL_KNOWLEDGE_QUESTIONS } from '../data/content'
import { sample } from '../lib/random'
import { playSound, vibrate } from '../lib/sound'
import { useApp } from '../state/AppContext'
import type { GameResultSummary, Question } from '../types'

const TOTAL = 10

export function GeneralKnowledgePage() {
  const { account, markIntroSeen, recordQuiz } = useApp()
  const navigate = useNavigate()
  const [questions, setQuestions] = useState<Question[]>(() => sample(GENERAL_KNOWLEDGE_QUESTIONS, TOTAL))
  const [index, setIndex] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [summary, setSummary] = useState<GameResultSummary | null>(null)
  const [showIntro, setShowIntro] = useState(() => !account?.progress.seenIntros.generalKnowledge)
  const finishedRef = useRef(false)
  const scoreRef = useRef(0)
  const feedbackRef = useRef<HTMLDivElement>(null)

  const current = questions[index]
  const isLast = index === questions.length - 1

  useEffect(() => {
    if (answered) feedbackRef.current?.focus()
  }, [answered])

  if (!account) return null

  function finish(finalScore: number) {
    if (finishedRef.current) return
    finishedRef.current = true
    const result = recordQuiz('generalKnowledge', { correct: finalScore, total: questions.length })
    setSummary(result)
  }

  function choose(optionIndex: number) {
    if (answered) return
    setAnswered(true)
    setSelected(optionIndex)
    const correct = optionIndex === current.correctIndex
    if (correct) {
      setScore((value) => value + 1)
      scoreRef.current += 1
      playSound('correct')
      vibrate(10)
    } else {
      playSound('wrong')
      vibrate(18)
    }
  }

  function next() {
    if (isLast) {
      finish(scoreRef.current)
      return
    }
    const nextIndex = index + 1
    setIndex(nextIndex)
    setAnswered(false)
    setSelected(null)
    playSound('tap')
  }

  function skip() {
    if (answered) return
    playSound('tap')
    if (isLast) {
      finish(scoreRef.current)
      return
    }
    setIndex((value) => value + 1)
    setAnswered(false)
    setSelected(null)
  }

  function retry() {
    finishedRef.current = false
    setQuestions(sample(GENERAL_KNOWLEDGE_QUESTIONS, TOTAL))
    setIndex(0)
    setAnswered(false)
    setSelected(null)
    setScore(0)
    scoreRef.current = 0
    setSummary(null)
  }

  function dismissIntro() {
    markIntroSeen('generalKnowledge')
    setShowIntro(false)
  }

  if (summary) {
    return (
      <GameTransition>
        <div className="game-page">
          <QuizResult
            title="General Knowledge complete"
            score={score}
            total={TOTAL}
            summary={summary}
            onRetry={retry}
            onHome={() => navigate('/')}
          />
        </div>
      </GameTransition>
    )
  }

  return (
    <GameTransition>
      <div className="game-page">
        <h1 className="visually-hidden">General Knowledge</h1>
        <GameTopline
          current={index + 1}
          total={questions.length}
          onExit={() => navigate('/play')}
          onShowRules={() => setShowIntro(true)}
        />
        <ProgressSegments current={index + 1} total={questions.length} />

        <QuestionCard label="General Knowledge" tone="mint">
          {current.prompt}
        </QuestionCard>

        <div className="option-list">
          {current.options.map((option, optionIndex) => {
            const isCorrect = optionIndex === current.correctIndex
            const isChosen = selected === optionIndex
            const state = !answered ? 'default' : isCorrect ? 'correct' : isChosen ? 'wrong' : 'default'
            return (
              <OptionButton
                key={option}
                index={optionIndex}
                label={option}
                state={state}
                selected={isChosen}
                disabled={answered}
                onClick={() => choose(optionIndex)}
              />
            )
          })}
        </div>

        {answered && (
          <FeedbackPanel
            panelRef={feedbackRef}
            tone={selected === current.correctIndex ? 'correct' : 'wrong'}
            title={selected === current.correctIndex ? 'Correct!' : 'Not quite.'}
            explanation={current.explanation}
            actionLabel={isLast ? 'See results' : 'Next question'}
            onAction={next}
          />
        )}

        {!answered && (
          <button type="button" className="btn btn--ghost btn--small skip-button" onClick={skip}>
            <SkipIcon size={20} /> Skip question
          </button>
        )}

        {showIntro && <GameIntro game="generalKnowledge" onDismiss={dismissIntro} />}
      </div>
    </GameTransition>
  )
}
