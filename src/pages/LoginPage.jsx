import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppState.jsx'
import './pages.css'

export default function LoginPage() {
  const navigate = useNavigate()
  const { actions } = useAppState()

  const [role, setRole] = useState('employee')

  const title = useMemo(() => {
    return role === 'employee' ? 'Employee Login' : 'Doctor Login'
  }, [role])

  function onSubmit(e) {
    e.preventDefault()
    actions.setRole(role)
    navigate(role === 'employee' ? '/employee/patients' : '/doctor/dashboard', { replace: true })
  }

  return (
    <div className="login-shell">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-mark">H</div>
          <div>
            <div className="login-name">Health Admin</div>
            <div className="login-sub">Demo portal (dummy data)</div>
          </div>
        </div>

        <h1 className="login-title">{title}</h1>

        <form onSubmit={onSubmit}>
          <label className="label">Select role</label>
          <div className="row" style={{ marginBottom: 12 }}>
            <label className="radio">
              <input
                type="radio"
                name="role"
                value="employee"
                checked={role === 'employee'}
                onChange={() => setRole('employee')}
              />
              Employee
            </label>
            <label className="radio">
              <input
                type="radio"
                name="role"
                value="doctor"
                checked={role === 'doctor'}
                onChange={() => setRole('doctor')}
              />
              Doctor
            </label>
          </div>

          <button className="btn primary" type="submit" style={{ width: '100%' }}>
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
