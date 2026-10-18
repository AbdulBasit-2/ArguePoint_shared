import { Routes, Route } from "react-router"
import DashboardLayout from "@/layouts/DashboardLayout"
import { LandingPage } from "@/pages/public/LandingPage"
import { Dashboard } from "@/pages/dashboard"
import DebateRoomPage from "@/pages/dashboard/DebateRoomPage"
import DebateSummaryPage from "@/pages/dashboard/DebateSummaryPage"
import PrivateRoute from "./PrivateRoute"
import RegisterPage from "@/pages/public/RegisterPage"
import NotificationsPage from "@/pages/dashboard/NotificationPage"
import LoginPage from "@/pages/public/LoginPage"
import ProfilePage from "@/pages/dashboard/ProfilePage"
import LeaderboardPage from "@/pages/dashboard/LeaderboardPage"
import NotFoundPage from "@/pages/public/NotFoundPage"

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Protected Dashboard */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="leaderboard" element={<LeaderboardPage />} />
        <Route path="debate-room" element={<DebateRoomPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="debate-summary" element={<DebateSummaryPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<NotFoundPage />} />
      {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
    </Routes>
  )
}
