import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout.jsx'
import { useAppState } from '../state/AppState.jsx'
import './pages.css'

export default function DoctorDashboardPage() {
  const navigate = useNavigate()
  const { role, patients } = useAppState()

  const [query, setQuery] = useState('')

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return patients.filter((p) => String(p.id).toLowerCase().includes(q))
  }, [patients, query])

  if (role !== 'doctor') return <Navigate to="/login" replace />

  return (
    <AppLayout title="Doctor Dashboard">
      <div className="card">
        <label className="label">Search by Patient ID</label>
        <input
          className="input"
          placeholder="e.g. P-1001"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div style={{ marginTop: 12 }}>
          {query.trim() ? (
            matches.length ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Patient ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Documents</th>
                  </tr>
                </thead>
                <tbody>
                  {matches.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <Link className="link" to={`/patient/${encodeURIComponent(p.id)}`}>
                          {p.id}
                        </Link>
                      </td>
                      <td>{p.name}</td>
                      <td>{p.age}</td>
                      <td>{p.documents?.length || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="hint">No matches.</div>
            )
          ) : (
            <div className="hint">Type a Patient ID to search.</div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
