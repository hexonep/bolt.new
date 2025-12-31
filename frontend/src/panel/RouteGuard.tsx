import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../app/providers/AuthProvider'

export const RouteGuard = ({ children }: { children: ReactNode }) => {
  const user = useAuth()
  if (!user) {
    return <Navigate to="/" replace />
  }
  if (!user.capabilities.includes('manage_options')) {
    return <Navigate to="/" replace />
  }
  return <>{children}</>
}
