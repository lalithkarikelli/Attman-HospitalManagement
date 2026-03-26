import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Modal from '../components/Modal.jsx'
import AppLayout from '../components/AppLayout.jsx'
import { useAppState } from '../state/AppState.jsx'
import './pages.css'

function PatientForm({ initial, onSave, showDocuments, documents, onAddDocuments }) {
  const [name, setName] = useState(initial?.name ?? '')
  const [email, setEmail] = useState(initial?.email ?? '')
  const [mobile, setMobile] = useState(initial?.mobile ?? '')
  const [age, setAge] = useState(initial?.age ?? '')

  return (
    <div>
      <div className="grid">
        <div>
          <label className="label">Name</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Mobile number</label>
          <input className="input" value={mobile} onChange={(e) => setMobile(e.target.value)} />
        </div>
        <div>
          <label className="label">Age</label>
          <input
            className="input"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
      </div>

      {showDocuments ? (
        <div style={{ marginTop: 18 }}>
          <h3 style={{ margin: '0 0 10px 0' }}>Upload Documents</h3>
          <input className="input" type="file" multiple onChange={(e) => onAddDocuments(e.target.files)} />
          <div style={{ marginTop: 10 }}>
            {documents?.length ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Document</th>
                    <th>Size</th>
                    <th>Added</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((d) => (
                    <tr key={d.id}>
                      <td>{d.name}</td>
                      <td>{Math.round(d.size / 1024)} KB</td>
                      <td>{d.addedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="hint" style={{ marginTop: 6 }}>
                No documents uploaded yet.
              </div>
            )}
          </div>
        </div>
      ) : null}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
        <button className="btn primary" type="button" onClick={() => onSave({ name, email, mobile, age })}>
          Save
        </button>
      </div>
    </div>
  )
}

export default function EmployeePatientsPage() {
  const navigate = useNavigate()
  const { role, patients, actions } = useAppState()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const editingPatient = useMemo(() => {
    if (!editingId) return null
    return patients.find((p) => p.id === editingId) || null
  }, [patients, editingId])

  if (role !== 'employee') return <Navigate to="/login" replace />

  function openAdd() {
    setEditingId(null)
    setModalOpen(true)
  }

  function openEdit(patientId) {
    setEditingId(patientId)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingId(null)
  }

  function savePatient(form) {
    if (editingId) {
      actions.updatePatient(editingId, form)
    } else {
      actions.addPatient(form)
    }
    closeModal()
  }

  function addDocs(files) {
    if (!editingId) return
    actions.addDocuments(editingId, files)
  }

  return (
    <AppLayout title="Patients">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <button className="btn primary" type="button" onClick={openAdd}>
          Add Patient
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Age</th>
              <th>Documents</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>
                  <button className="link" type="button" onClick={() => openEdit(p.id)}>
                    {p.id}
                  </button>
                </td>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.mobile}</td>
                <td>{p.age}</td>
                <td>{p.documents?.length || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen ? (
        <Modal
          title={editingId ? `Edit Patient (${editingId})` : 'Add Patient'}
          onClose={closeModal}
          footer={
            <button className="btn" type="button" onClick={closeModal}>
              Close
            </button>
          }
        >
          <PatientForm
            initial={editingPatient}
            onSave={savePatient}
            showDocuments={Boolean(editingId)}
            documents={editingPatient?.documents || []}
            onAddDocuments={addDocs}
          />
        </Modal>
      ) : null}
    </AppLayout>
  )
}
