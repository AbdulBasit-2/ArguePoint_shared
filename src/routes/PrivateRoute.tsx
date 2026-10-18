import { Navigate } from "react-router"
import type React from "react"
import { useAuth } from "@/context/AuthContext"

export default function PrivateRoute({
  children,
}: {
  children: React.ReactNode
}) {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}
