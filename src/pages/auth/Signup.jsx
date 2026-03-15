import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import api from '../../utils/api'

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

function getPwdStrength(value) {
  let score = 0
  if (value.length >= 8) score += 1
  if (/[A-Z]/.test(value)) score += 1
  if (/[0-9]/.test(value)) score += 1
  if (/[^A-Za-z0-9]/.test(value)) score += 1

  if (score <= 1) return { level: 'weak', label: 'Weak', color: 'var(--error)' }
  if (score === 2) return { level: 'weak', label: 'Fair', color: 'var(--terra)' }
  if (score === 3) return { level: 'medium', label: 'Good', color: 'var(--terra)' }
  return { level: 'strong', label: 'Strong', color: 'var(--success)' }
}

export default function Signup({ onSwitch }) {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ fname: '', lname: '', email: '', phone: '', password: '', confirm: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.fname.trim()) nextErrors.fname = 'First name is required'
    if (!form.lname.trim()) nextErrors.lname = 'Last name is required'
    if (!form.email) nextErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email'

    if (form.phone && !/^\d{10,}$/.test(form.phone.replace(/\D/g, ''))) nextErrors.phone = 'Enter a valid phone'
    if (!form.password) nextErrors.password = 'Password is required'
    else if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters'

    if (!form.confirm) nextErrors.confirm = 'Please confirm your password'
    else if (form.confirm !== form.password) nextErrors.confirm = 'Passwords do not match'

    if (!agreed) nextErrors.agreed = 'Please accept the terms'

    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setLoading(true)
    try {
      console.log('Signing up:', form.email.trim())

      const res = await api.post('/auth/register', {
        name: `${form.fname} ${form.lname}`.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        role: 'tenant',
      })

      console.log('Signup response:', res.data)

      const token = res.data?.token || res.data?.data?.token
      const authUser = res.data?.user || res.data?.data?.user

      if (!token || !authUser) {
        setFormError('Signup failed. Please try again.')
        return
      }

      login(authUser, token)

      navigate('/tenant/dashboard', { replace: true })
    } catch (error) {
      console.error('Signup error:', error)
      const status = error.response?.status
      const message = error.response?.data?.message

      if (status === 400) {
        setFormError(message || 'Invalid details. Try again.')
      } else if (!error.response) {
        setFormError('Cannot connect to server. Make sure backend is running.')
      } else {
        setFormError(message || 'Signup failed. Try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const wrapClass = (field) => {
    if (errors[field]) return 'input-wrap error'
    if (form[field] && !errors[field]) return 'input-wrap valid'
    return 'input-wrap'
  }

  const pwd = form.password ? getPwdStrength(form.password) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="fade-up">
      <div className="form-heading">
        Create
        <br />
        <em>Account</em>
      </div>
      <div className="form-subtext">Join RentWise and start managing your assets today.</div>

      <div className="input-row">
        <div className="input-group">
          <label>First Name</label>
          <div className={wrapClass('fname')}>
            <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input type="text" placeholder="Ramesh" value={form.fname} onChange={(event) => update('fname', event.target.value)} />
          </div>
          {errors.fname ? <div className="field-msg error">{errors.fname}</div> : null}
        </div>

        <div className="input-group">
          <label>Last Name</label>
          <div className={wrapClass('lname')}>
            <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input type="text" placeholder="Kumar" value={form.lname} onChange={(event) => update('lname', event.target.value)} />
          </div>
          {errors.lname ? <div className="field-msg error">{errors.lname}</div> : null}
        </div>
      </div>

      <div className="input-group">
        <label>Email Address</label>
        <div className={wrapClass('email')}>
          <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,12 2,6" />
          </svg>
          <input type="email" placeholder="you@example.com" value={form.email} onChange={(event) => update('email', event.target.value)} />
        </div>
        {errors.email ? <div className="field-msg error">{errors.email}</div> : null}
        {!errors.email && form.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? (
          <div className="field-msg valid" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <CheckCircle2 size={12} /> Looks good!
          </div>
        ) : null}
      </div>

      <div className="input-group">
        <label>Phone Number</label>
        <div className={wrapClass('phone')}>
          <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={(event) => update('phone', event.target.value)} />
        </div>
        {errors.phone ? <div className="field-msg error">{errors.phone}</div> : null}
      </div>

      <div className="input-group">
        <label>Password</label>
        <div className={wrapClass('password')}>
          <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <input
            type={showPwd ? 'text' : 'password'}
            placeholder="Minimum 6 characters"
            value={form.password}
            onChange={(event) => update('password', event.target.value)}
          />
          <button type="button" className="pwd-toggle" onClick={() => setShowPwd(!showPwd)}>
            <EyeIcon open={showPwd} />
          </button>
        </div>
        {errors.password ? <div className="field-msg error">{errors.password}</div> : null}

        {form.password && pwd ? (
          <div className="pwd-strength">
            <div className="pwd-strength-bar">
              {[0, 1, 2, 3].map((index) => {
                const filledCount = pwd.level === 'weak' ? 1 : pwd.level === 'medium' ? 3 : 4
                return (
                  <div
                    key={index}
                    className={`pwd-bar-seg${index < filledCount ? ` ${pwd.level}` : ''}`}
                  />
                )
              })}
            </div>
            <div className="pwd-strength-label" style={{ color: pwd.color }}>
              Strength: {pwd.label}
            </div>
          </div>
        ) : null}
      </div>

      <div className="input-group">
        <label>Confirm Password</label>
        <div className={wrapClass('confirm')}>
          <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <input
            type={showConfirm ? 'text' : 'password'}
            placeholder="Re-enter password"
            value={form.confirm}
            onChange={(event) => update('confirm', event.target.value)}
          />
          <button type="button" className="pwd-toggle" onClick={() => setShowConfirm(!showConfirm)}>
            <EyeIcon open={showConfirm} />
          </button>
        </div>
        {errors.confirm ? <div className="field-msg error">{errors.confirm}</div> : null}
        {!errors.confirm && form.confirm && form.confirm === form.password ? (
          <div className="field-msg valid" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <CheckCircle2 size={12} /> Passwords match
          </div>
        ) : null}
      </div>

      <div className="check-row">
        <input
          type="checkbox"
          id="terms"
          checked={agreed}
          onChange={(event) => {
            setAgreed(event.target.checked)
            setErrors((prev) => ({ ...prev, agreed: '' }))
          }}
        />
        <label htmlFor="terms">
          I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
        </label>
      </div>
      {errors.agreed ? (
        <div className="field-msg error" style={{ marginTop: '-12px', marginBottom: '12px' }}>
          {errors.agreed}
        </div>
      ) : null}

      {formError ? <div className="field-msg error">{formError}</div> : null}

      <button type="submit" className="btn-submit" disabled={loading}>
        {loading ? 'Creating account...' : 'Create Account'}
        {!loading ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        ) : null}
      </button>

      <div className="switch-text">
        Already have an account?{' '}
        <button type="button" onClick={onSwitch}>
          Sign in -&gt;
        </button>
      </div>
    </form>
  )
}
