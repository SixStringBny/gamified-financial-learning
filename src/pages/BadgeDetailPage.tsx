import { Link, useParams } from 'react-router-dom'
import { BadgeTile } from '../components/BadgeTile'
import { BADGE_BY_ID } from '../data/content'
import { formatDate } from '../lib/format'
import { useApp } from '../state/AppContext'
import type { BadgeId } from '../types'

export function BadgeDetailPage() {
  const { badgeId } = useParams()
  const { account } = useApp()
  const badge = badgeId ? BADGE_BY_ID[badgeId as BadgeId] : undefined

  if (!badge) {
    return (
      <div className="page page--narrow">
        <h1 className="page-title">Badge not found</h1>
        <Link className="btn btn--primary" to="/">
          Back to home
        </Link>
      </div>
    )
  }

  const earnedAt = account?.progress.badges[badge.id]
  return (
    <div className="page badge-detail">
      <div className="badge-detail__hero">
        <BadgeTile badge={badge} earned={Boolean(earnedAt)} size="lg" />
      </div>
      <h1 className="badge-detail__title">{badge.name}</h1>
      <p className={`badge-detail__status ${earnedAt ? 'is-earned' : ''}`}>
        {earnedAt ? `Earned ${formatDate(earnedAt)}` : 'Locked'}
      </p>
      <div className="badge-detail__card">
        <p>{badge.description}</p>
      </div>
      {!earnedAt && (
        <div className="badge-detail__hint">
          <strong>How to unlock</strong>
          <p>{badge.hint}</p>
        </div>
      )}
    </div>
  )
}
