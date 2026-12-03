import { Link } from 'react-router-dom'

/** P1 placeholder so the Play destination never dead-ends. P2 replaces it. */
export function PlayPage() {
  return (
    <div className="page">
      <h1 className="page-title">Play</h1>
      <div className="empty-state">
        <p className="empty-state__title">Your games hub is coming together</p>
        <p className="empty-state__copy">
          The Play hub becomes the home for every game in the next phase. Until then, jump straight
          in below.
        </p>
        <div className="chip-row">
          <Link className="chip" to="/play/general-knowledge">
            General Knowledge
          </Link>
          <Link className="chip" to="/play/quick-time-choice">
            Quick Time Choice
          </Link>
          <Link className="chip" to="/budget">
            Budget
          </Link>
        </div>
      </div>
    </div>
  )
}
