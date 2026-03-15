import { Building2, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { authApi } from '../services/api'

const loginConfig = {
  user: {
    title: 'User Login',
    subtitle: 'Sign in to manage assets, rentals, and tenant operations.',
    icon: Building2,
    endpoint: authApi.loginUser,
    alternateText: 'Admin access?',
    alternatePath: '/login/admin',
    alternateLabel: 'Go to Admin Login',
  },
  admin: {
    title: 'Admin Login',
    subtitle: 'Sign in with admin credentials to manage users and platform controls.',
    icon: ShieldCheck,
    endpoint: authApi.loginAdmin,
    alternateText: 'Need user access?',
    alternatePath: '/login/user',
    alternateLabel: 'Go to User Login',
  },
}

function LoginPage({ mode = 'user' }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const config = loginConfig[mode]
  const Icon = config.icon

  const submitLogin = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data } = await config.endpoint(form)
      login(data)
      const redirectPath = location.state?.from?.pathname || '/app/dashboard'
      navigate(redirectPath, { replace: true })
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Login failed. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,#d8f5ff_0%,transparent_35%),radial-gradient(circle_at_85%_20%,#b8f0e8_0%,transparent_38%)]" />

      <div className="glass-card relative z-10 w-full max-w-md p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-brand-50 p-3 text-brand-700">
            <Icon size={20} />
          </div>
          <div>
            <p className="text-lg font-semibold text-brand-900">{config.title}</p>
            <p className="text-xs text-slate-500">{config.subtitle}</p>
          </div>
        </div>

        <form className="space-y-3" onSubmit={submitLogin}>
          <input
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
          <input
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            required
          />

          {error ? <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p> : null}

          <button
            className="w-full rounded-xl bg-brand-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-70"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {location.state?.signupMessage ? (
          <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-center text-xs text-emerald-700">
            {location.state.signupMessage}
          </p>
        ) : null}

        <div className="mt-4 text-center text-xs text-slate-500">
          New here?{' '}
          <Link className="font-semibold text-brand-700" to="/signup">
            Create account
          </Link>
          {' · '}
          {config.alternateText}{' '}
          <Link className="font-semibold text-brand-700" to={config.alternatePath}>
            {config.alternateLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
