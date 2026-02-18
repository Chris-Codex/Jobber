import LoginPage from './pages/LoginPage'
import { Routes, Route } from 'react-router-dom'
import SignupPage from './pages/SignupPage'
import Dashboard from './pages/Dashboard'
import DashboardLayout from './components/layouts/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import AppliedJobs from './pages/AppliedJobs'
import PostedJobs from './pages/PostedJobs'


function App() {
  
  return (
    <main>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="appliedjobs" element={<AppliedJobs />} />
              <Route path="postedjobs" element={<PostedJobs />} />
            </Route>
        </Route>
      </Routes>
    </main>
  )
}

export default App
