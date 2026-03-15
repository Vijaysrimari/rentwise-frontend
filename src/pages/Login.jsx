import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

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
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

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
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 1200)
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

  if (success) {
    return (
      <div className="success-overlay fade-up">
        <div className="success-icon">
          <CheckCircle2 size={30} />
        </div>
        <div className="success-title">
          Welcome <em>Back!</em>
        </div>
        <div className="success-msg">You've signed in successfully. Redirecting to your dashboard...</div>
        <button className="btn-go" onClick={() => navigate('/app/dashboard')} type="button">
          Go to Dashboard -&gt;
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="fade-up">
      <div className="form-heading">
        Welcome
        <br />
        <em>Back</em>
      </div>
      <div className="form-subtext">Sign in to manage your assets and rentals.</div>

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
            onChange={(event) => {
              setForm({ ...form, email: event.target.value })
              setErrors({ ...errors, email: '' })
            }}
          />
        </div>
        {errors.email ? <div className="field-msg error">{errors.email}</div> : null}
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
        {loading ? 'Signing in...' : 'Sign In'}
        {!loading ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        ) : null}
      </button>

      <div className="switch-text">
        Don't have an account?{' '}
        <button type="button" onClick={onSwitch}>
          Create one -&gt;
        </button>
      </div>
    </form>
  )
}
