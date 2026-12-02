import { useApp } from '../state/AppContext'
import { RefreshIcon } from './Icons'

export function NeedRefreshBanner() {
  const { needRefresh, refreshApp } = useApp()
  if (!needRefresh) return null
  return (
    <div className="refresh-banner" role="status">
      <span>A new version of CoinQuest is ready.</span>
      <button type="button" className="btn btn--small btn--primary" onClick={refreshApp}>
        <RefreshIcon size={16} /> Refresh
      </button>
    </div>
  )
}
