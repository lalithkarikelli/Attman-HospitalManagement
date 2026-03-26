import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppState.jsx'
import './layout.css'

export default function AppLayout({ title, children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { role, actions } = useAppState()

  function logout() {
    actions.logout()
    navigate('/login', { replace: true })
  }

  const navItems = role === 'employee'
    ? [{ to: '/employee/patients', label: 'Patients' }]
    : [{ to: '/doctor/dashboard', label: 'Dashboard' }]

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">H</div>
          <div>
            <div className="brand-name">Health Admin</div>
            <div className="brand-sub">{role === 'employee' ? 'Employee' : 'Doctor'}</div>
          </div>
        </div>

        <nav className="nav">
          {navItems.map((item) => {
            const active = location.pathname === item.to
            return (
              <Link key={item.to} className={`nav-item ${active ? 'active' : ''}`} to={item.to}>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="btn" type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-title">{title}</div>
          <div className="topbar-actions">
            <div className="badge">{role}</div>
          </div>
        </header>

        <main className="content">{children}</main>
      </div>
    </div>
  )
}
