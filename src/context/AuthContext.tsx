import type { IUser } from "@/interfaces/user.interface"
import React, { createContext, useContext, useState } from "react"

type AuthContextType = {
  user: IUser | null
  isAuthenticated: boolean
  login: (user: IUser) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function getStoredUser(): IUser | null {
  try {
    const storedUser = localStorage.getItem("argue_point_auth_user")
    return storedUser ? JSON.parse(storedUser) as IUser : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<IUser | null>(getStoredUser)

  const login = (userData: IUser) => {
    setUser(userData)
    localStorage.setItem("argue_point_auth_user", JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("argue_point_auth_user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
