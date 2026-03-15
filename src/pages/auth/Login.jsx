import { useState } from 'react'
import { House, KeyRound, User } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import api from '../../utils/api'

const roles = [
  { Icon: User, label: 'Tenant', value: 'tenant' },
  { Icon: House, label: 'Owner', value: 'owner' },
  { Icon: KeyRound, label: 'Manager', value: 'manager' },
]

const FIXED_CREDENTIALS = {
  owner: {
    email: 'owner@rentwise.com',
    password: 'Owner@1234',
  },
  manager: {
    email: 'manager@rentwise.com',
    password: 'Manager@1234',
  },
}

const getRoleDefaults = (selectedRole, fallbackEmail = '') => {
  if (selectedRole === 'owner') {
    return {
      email: FIXED_CREDENTIALS.owner.email,
      password: FIXED_CREDENTIALS.owner.password,
    }
  }

  if (selectedRole === 'manager') {
    return {
      email: FIXED_CREDENTIALS.manager.email,
      password: FIXED_CREDENTIALS.manager.password,
    }
  }

  return {
    email: fallbackEmail,
    password: '',
  }
}

const EyeIcon = ({ open }) =>
  open ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )

export default function Login({ onSwitch }) {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [searchParams] = useSearchParams()
  const queryRole = searchParams.get('role')
  const queryEmail = searchParams.get('email') || ''
  const isNewSignup = searchParams.get('new') === '1'
  const accountExists = searchParams.get('exists') === '1'

  const initialRole = ['tenant', 'owner', 'manager'].includes(queryRole) ? queryRole : 'tenant'
  const [role, setRole] = useState(initialRole)
  const [form, setForm] = useState(getRoleDefaults(initialRole, queryEmail))
  const [showPwd, setShowPwd] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [authError, setAuthError] = useState('')

  const validate = () => {
    const nextErrors = {}
    if (!form.email) {
      nextErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email'
    }
    if (!form.password) {
      nextErrors.password = 'Password is required'
    }
    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setAuthError('')
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setLoading(true)
    try {
      const normalizedEmail = form.email.trim().toLowerCase()

      if (role === 'owner') {
        if (
          normalizedEmail !== FIXED_CREDENTIALS.owner.email ||
          form.password !== FIXED_CREDENTIALS.owner.password
        ) {
          setAuthError('Owner login: use owner@rentwise.com / Owner@1234')
          setLoading(false)
          return
        }
      }

      if (role === 'manager') {
        if (
          normalizedEmail !== FIXED_CREDENTIALS.manager.email ||
          form.password !== FIXED_CREDENTIALS.manager.password
        ) {
          setAuthError('Manager login: use manager@rentwise.com / Manager@1234')
          setLoading(false)
          return
        }
      }

      const res = await api.post('/auth/login', {
        email: normalizedEmail,
        password: form.password,
      })

      const token = res.data?.token || res.data?.data?.token
      const authUser = res.data?.user || res.data?.data?.user

      if (role === 'owner' && authUser?.role !== 'owner') {
        setAuthError('This account is not an owner account.')
        setLoading(false)
        return
      }

      if (role === 'manager' && authUser?.role !== 'manager') {
        setAuthError('This account is not a manager account.')
        setLoading(false)
        return
      }

      if (role === 'tenant' && authUser?.role !== 'tenant') {
        setAuthError('This account is not a tenant account.')
        setLoading(false)
        return
      }

      login(authUser, token)

      const dashboardByRole = {
        tenant: '/tenant/dashboard',
        owner: '/owner/dashboard',
        manager: '/manager/dashboard',
        admin: '/admin/dashboard',
      }

      navigate(dashboardByRole[authUser?.role] || '/tenant/dashboard', { replace: true })
    } catch (error) {
      const status = error.response?.status
      const message = error.response?.data?.message

      if (status === 401) {
        if (role === 'tenant') {
          setAuthError('Wrong email or password. If you just signed up, try again. Passwords are case-sensitive.')
        } else {
          setAuthError('Invalid email or password.')
        }
      } else if (status === 400) {
        setAuthError(message || 'Please fill all fields.')
      } else if (!error.response) {
        setAuthError('Cannot connect to server. Make sure backend is running on port 5000.')
      } else {
        setAuthError(message || 'Login failed. Try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleRoleClick = (nextRole) => {
    setRole(nextRole)
    setAuthError('')
    setErrors({})
    setForm(getRoleDefaults(nextRole))
  }

  const getWrapClass = (field) => {
    if (errors[field]) {
      return 'input-wrap error'
    }
    if (form[field] && !errors[field]) {
      return 'input-wrap valid'
    }
    return 'input-wrap'
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="fade-up">
      <div className="form-heading">
        Welcome
        <br />
        <em>Back</em>
      </div>
      <div className="form-subtext">Sign in to manage your assets and rentals.</div>

      {isNewSignup ? (
        <div className="field-msg valid" style={{ marginBottom: '12px' }}>
          Account created. Please login to continue.
        </div>
      ) : null}

      {accountExists ? (
        <div className="field-msg valid" style={{ marginBottom: '12px' }}>
          Account already exists for this role. Please login.
        </div>
      ) : null}

      <div className="role-selector">
        {roles.map((item) => (
          <div
            key={item.value}
            className={`role-btn${role === item.value ? ' selected' : ''}`}
            onClick={() => handleRoleClick(item.value)}
          >
            <span className="role-icon" style={{ display: 'inline-flex', justifyContent: 'center' }}>
              <item.Icon size={18} strokeWidth={2} />
            </span>
            <span className="role-label">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="input-group">
        <label>Email Address</label>
        <div className={getWrapClass('email')}>
          <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,12 2,6" />
          </svg>
          <input
            type="email"
            placeholder="you@example.com"
            value={form.email}
            readOnly={role === 'owner' || role === 'manager'}
            style={{
              background: role === 'owner' || role === 'manager' ? 'var(--cream2)' : 'white',
              cursor: role === 'owner' || role === 'manager' ? 'not-allowed' : 'text',
            }}
            onChange={(event) => {
              if (role === 'tenant') {
                setForm({ ...form, email: event.target.value })
                setErrors({ ...errors, email: '' })
              }
            }}
          />
        </div>
        {errors.email ? <div className="field-msg error">{errors.email}</div> : null}
        {!errors.email && role === 'owner' ? (
          <div style={{ fontSize: 11, color: 'var(--terra)', marginTop: 4, fontWeight: 500 }}>
            Fixed credential - owner@rentwise.com
          </div>
        ) : null}
        {!errors.email && role === 'manager' ? (
          <div style={{ fontSize: 11, color: 'var(--terra)', marginTop: 4, fontWeight: 500 }}>
            Fixed credential - manager@rentwise.com
          </div>
        ) : null}
        {!errors.email && role === 'tenant' ? (
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
            Enter your registered email address
          </div>
        ) : null}
      </div>

      <div className="input-group">
        <label>Password</label>
        <div className={getWrapClass('password')}>
          <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <input
            type={showPwd ? 'text' : 'password'}
            placeholder="Enter your password"
            value={form.password}
            onChange={(event) => {
              setForm({ ...form, password: event.target.value })
              setErrors({ ...errors, password: '' })
            }}
          />
          <button type="button" className="pwd-toggle" onClick={() => setShowPwd(!showPwd)}>
            <EyeIcon open={showPwd} />
          </button>
        </div>
        {errors.password ? <div className="field-msg error">{errors.password}</div> : null}
      </div>

      <div className="forgot-row">
        <a href="#" className="forgot-link">
          Forgot password?
        </a>
      </div>

      <button type="submit" className="btn-submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Sign In'}
        {!loading ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        ) : null}
      </button>

      {authError ? <div className="field-msg error">{authError}</div> : null}

      <div className="switch-text">
        Don't have an account?{' '}
        <button type="button" onClick={onSwitch}>
          Create one -&gt;
        </button>
      </div>
    </form>
  )
}
