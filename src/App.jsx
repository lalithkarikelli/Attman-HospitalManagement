import { Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './state/AppState.jsx'
import LoginPage from './pages/LoginPage.jsx'
import EmployeePatientsPage from './pages/EmployeePatientsPage.jsx'
import DoctorDashboardPage from './pages/DoctorDashboardPage.jsx'
import PatientDetailsPage from './pages/PatientDetailsPage.jsx'

const App=()=>{
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/employee/patients" element={<EmployeePatientsPage />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboardPage />} />
        <Route path="/patient/:patientId" element={<PatientDetailsPage />} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AppProvider>
  )
}
export default App
