import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from './nav'

export function TabBar() {
  return (
    <nav className="tab-bar" aria-label="Primary">
      <ul className="tab-bar__list">
        {NAV_ITEMS.map(({ to, label, Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) => `tab-bar__link${isActive ? ' is-active' : ''}`}
            >
              <span className="tab-bar__icon" aria-hidden="true">
                <Icon size={24} />
              </span>
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
