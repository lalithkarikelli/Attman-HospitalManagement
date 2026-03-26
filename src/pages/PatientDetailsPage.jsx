import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useAppState } from '../state/AppState.jsx'
import AppLayout from '../components/AppLayout.jsx'
import './pages.css'

export default function PatientDetailsPage() {
  const { patientId } = useParams()
  const { role, patients, actions } = useAppState()

  const patient = useMemo(() => {
    const decoded = patientId ? decodeURIComponent(patientId) : ''
    return patients.find((p) => p.id === decoded) || null
  }, [patients, patientId])

  if (role !== 'doctor') return <Navigate to="/login" replace />
  if (!patient) {
    return <AppLayout title="Patient Details"><div className="card"><div className="hint">Patient not found.</div></div></AppLayout>
  }

  function onUpload(files) {
    actions.addDocuments(patient.id, files)
  }

  return (
    <AppLayout title="Patient Details">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
          <Link className="btn" to="/doctor/dashboard">Back</Link>
        </div>

        <div className="grid">
          <div>
            <div className="label">Patient ID</div>
            <div>{patient.id}</div>
          </div>
          <div>
            <div className="label">Name</div>
            <div>{patient.name}</div>
          </div>
          <div>
            <div className="label">Email</div>
            <div>{patient.email}</div>
          </div>
          <div>
            <div className="label">Mobile</div>
            <div>{patient.mobile}</div>
          </div>
          <div>
            <div className="label">Age</div>
            <div>{patient.age}</div>
          </div>
          <div>
            <div className="label">Documents</div>
            <div>{patient.documents?.length || 0}</div>
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid #eee', margin: '16px 0' }} />

        <h3 style={{ marginTop: 0 }}>Upload Records</h3>
        <input className="input" type="file" multiple onChange={(e) => onUpload(e.target.files)} />

        <div style={{ marginTop: 12 }}>
          {patient.documents?.length ? (
            <table className="table">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Size</th>
                  <th>Added</th>
                </tr>
              </thead>
              <tbody>
                {patient.documents.map((d) => (
                  <tr key={d.id}>
                    <td>{d.name}</td>
                    <td>{Math.round(d.size / 1024)} KB</td>
                    <td>{d.addedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="hint">No records uploaded yet.</div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
