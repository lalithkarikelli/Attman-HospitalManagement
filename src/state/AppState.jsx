import { createContext, useContext, useMemo, useState } from 'react'

const AppContext = createContext(null)

function createInitialPatients() {
  return [
    {
      id: 'P-1001',
      name: 'Asha Kumar',
      email: 'asha.kumar@example.com',
      mobile: '9876543210',
      age: 28,
      documents: [
        { id: 'D-1', name: 'Blood_Test.pdf', size: 23456, addedAt: '2026-03-01' },
      ],
    },
    {
      id: 'P-1002',
      name: 'Rahul Singh',
      email: 'rahul.singh@example.com',
      mobile: '9123456780',
      age: 35,
      documents: [],
    },
  ]
}

function generatePatientId(existingPatients) {
  const numbers = existingPatients
    .map((p) => String(p.id || ''))
    .map((id) => {
      const match = id.match(/P-(\d+)/)
      return match ? Number(match[1]) : null
    })
    .filter((n) => Number.isFinite(n))
  const max = numbers.length ? Math.max(...numbers) : 1000
  return `P-${max + 1}`
}

function generateDocId(existingDocs) {
  const numbers = existingDocs
    .map((d) => String(d.id || ''))
    .map((id) => {
      const match = id.match(/D-(\d+)/)
      return match ? Number(match[1]) : null
    })
    .filter((n) => Number.isFinite(n))
  const max = numbers.length ? Math.max(...numbers) : 0
  return `D-${max + 1}`
}

export function AppProvider({ children }) {
  const [role, setRole] = useState(null) // 'employee' | 'doctor' | null
  const [patients, setPatients] = useState(() => createInitialPatients())

  const actions = useMemo(() => {
    return {
      setRole,
      logout() {
        setRole(null)
      },
      addPatient({ name, email, mobile, age }) {
        setPatients((prev) => {
          const id = generatePatientId(prev)
          return [
            ...prev,
            {
              id,
              name: name?.trim() ?? '',
              email: email?.trim() ?? '',
              mobile: mobile?.trim() ?? '',
              age: Number(age) || 0,
              documents: [],
            },
          ]
        })
      },
      updatePatient(patientId, { name, email, mobile, age }) {
        setPatients((prev) =>
          prev.map((p) =>
            p.id === patientId
              ? {
                  ...p,
                  name: name?.trim() ?? '',
                  email: email?.trim() ?? '',
                  mobile: mobile?.trim() ?? '',
                  age: Number(age) || 0,
                }
              : p,
          ),
        )
      },
      getPatient(patientId) {
        return patients.find((p) => p.id === patientId) || null
      },
      addDocuments(patientId, files) {
        const fileList = Array.from(files || [])
        if (!fileList.length) return

        setPatients((prev) =>
          prev.map((p) => {
            if (p.id !== patientId) return p
            const existingDocs = p.documents || []
            const today = new Date().toISOString().slice(0, 10)
            const newDocs = fileList.map((f) => ({
              id: generateDocId(existingDocs),
              name: f.name,
              size: f.size,
              addedAt: today,
            }))
            return { ...p, documents: [...existingDocs, ...newDocs] }
          }),
        )
      },
    }
  }, [patients])

  const value = useMemo(() => ({ role, patients, actions }), [role, patients, actions])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppState must be used within AppProvider')
  return ctx
}
