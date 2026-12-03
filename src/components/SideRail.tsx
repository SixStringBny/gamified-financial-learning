import { Link, NavLink } from 'react-router-dom'
import { Coin } from './Coin'
import { NAV_ITEMS } from './nav'

export function SideRail() {
  return (
    <aside className="side-rail" aria-label="CoinQuest">
      <Link to="/" className="side-rail__brand" aria-label="CoinQuest home">
        <span aria-hidden="true">
          <Coin size={36} />
        </span>
        <span>CoinQuest</span>
      </Link>

      <nav aria-label="Primary">
        <ul className="side-rail__list">
          {NAV_ITEMS.map(({ to, label, Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) => `side-rail__link${isActive ? ' is-active' : ''}`}
              >
                <Icon size={22} />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <p className="side-rail__foot">
        Local-first. Your progress stays on this device.
      </p>
    </aside>
  )
}
