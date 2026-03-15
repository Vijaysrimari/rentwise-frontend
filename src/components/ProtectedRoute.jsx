import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

const DASHBOARD_BY_ROLE = {
  owner: '/owner/dashboard',
  tenant: '/tenant/dashboard',
  manager: '/manager/dashboard',
}

function ProtectedRoute({ children, role }) {
  const { user } = useAuth()
  const token = localStorage.getItem('token')

  const tokenExpired = (() => {
    if (!token) return true
    try {
      const base64 = token.split('.')[1]
      if (!base64) return true
      const normalized = base64.replace(/-/g, '+').replace(/_/g, '/')
      const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4)
      const payload = JSON.parse(atob(padded))
      return !payload?.id
    } catch {
      return true
    }
  })()

  if (!user || tokenExpired) {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('rentwise_user')
    return <Navigate to="/auth" replace />
  }

  if (role && user.role !== role) {
    const redirectPath = DASHBOARD_BY_ROLE[user.role] || '/auth'
    return <Navigate to={redirectPath} replace />
  }

  return children
}

export default ProtectedRoute
