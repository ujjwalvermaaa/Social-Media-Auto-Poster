import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import Analytics from '@/pages/Analytics'
import Automations from '@/pages/Automations'
import Calendar from '@/pages/Calendar'
import Dashboard from '@/pages/Dashboard'
import Landing from '@/pages/Landing'
import Media from '@/pages/Media'
import Platforms from '@/pages/Platforms'
import Posts from '@/pages/Posts'
import Settings from '@/pages/Settings'
import Login from '@/pages/auth/Login'
import Register from '@/pages/auth/Register'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="posts" element={<Posts />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="platforms" element={<Platforms />} />
            <Route path="media" element={<Media />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="automations" element={<Automations />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
