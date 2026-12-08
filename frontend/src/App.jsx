import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import useBackendStatus from './hooks/useBackendStatus.js'
import Dashboard from './pages/Dashboard.jsx'
import WebTesting from './pages/WebTesting.jsx'
import APITesting from './pages/APITesting.jsx'
import MobileTesting from './pages/MobileTesting.jsx'
import TestData from './pages/TestData.jsx'
import ExecutionHistory from './pages/ExecutionHistory.jsx'
import Reports from './pages/Reports.jsx'
import Settings from './pages/Settings.jsx'

export default function App() {
  const backend = useBackendStatus()
  return (
    <div className="min-h-screen md:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Navbar backend={backend} />
        <main className="p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Dashboard backend={backend} />} />
            <Route path="/web" element={<WebTesting />} />
            <Route path="/api-testing" element={<APITesting />} />
            <Route path="/mobile" element={<MobileTesting />} />
            <Route path="/data" element={<TestData />} />
            <Route path="/history" element={<ExecutionHistory />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings backend={backend} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
