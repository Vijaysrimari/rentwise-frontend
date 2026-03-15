import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthContext from './authContextStore'

const AUTH_STORAGE_KEY = 'user'

function decodeTokenPayload(token) {
  const middle = token?.split('.')?.[1]
  if (!middle) return null
  const normalized = middle.replace(/-/g, '+').replace(/_/g, '/')
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4)
  return JSON.parse(atob(padded))
}

function normalizeUser(userData) {
  const source = userData?.data?.user && typeof userData.data.user === 'object'
    ? userData.data.user
    : userData?.user && typeof userData.user === 'object'
      ? userData.user
      : userData

  if (!source || typeof source !== 'object') {
    return null
  }

  return {
    id: source.id ?? source._id ?? '',
    _id: source._id ?? source.id ?? '',
    name: source.name ?? '',
    email: source.email ?? '',
    role: source.role ?? '',
    phone: source.phone ?? '',
    address: source.address ?? '',
    bio: source.bio ?? '',
    createdAt: source.createdAt ?? '',
  }
}

function readStoredUser() {
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY) || localStorage.getItem('rentwise_user')
    if (!stored) return null

    const token = localStorage.getItem('token')
    if (token) {
      const payload = decodeTokenPayload(token)
      if (!payload?.exp || payload.exp * 1000 < Date.now()) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        localStorage.removeItem('rentwise_user')
        return null
      }
    }

    return normalizeUser(JSON.parse(stored))
  } catch {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('rentwise_user')
    return null
  }
}

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => readStoredUser())

  const login = useCallback((userData, tokenArg) => {
    const nextUser = normalizeUser(userData)
    setUser(nextUser)
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser))
    localStorage.setItem('rentwise_user', JSON.stringify(nextUser))

    const nextToken = tokenArg || userData?.data?.token || userData?.token || ''
    if (nextToken) {
      localStorage.setItem('token', nextToken)
      console.log('Token saved to localStorage')
    } else {
      console.warn('No token received in login()!')
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem(AUTH_STORAGE_KEY)
    localStorage.removeItem('rentwise_user')
    localStorage.removeItem('token')
    navigate('/auth', { replace: true })
  }, [navigate])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
