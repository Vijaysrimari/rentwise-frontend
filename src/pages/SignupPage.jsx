import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../services/api'

function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'tenant' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const submitSignup = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      await authApi.signup(form)
      navigate('/login/user', {
        replace: true,
        state: {
          signupMessage: 'Account created successfully. Please sign in.',
        },
      })
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Signup failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,#cffafe_0%,transparent_35%),radial-gradient(circle_at_85%_20%,#fde68a_0%,transparent_38%)]" />

      <div className="glass-card relative z-10 w-full max-w-md p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-brand-50 p-3 text-brand-700">
            <UserPlus size={20} />
          </div>
          <div>
            <p className="text-lg font-semibold text-brand-900">Create Account</p>
            <p className="text-xs text-slate-500">Signup to start managing rentals with RentWise.</p>
          </div>
        </div>

        <form className="space-y-3" onSubmit={submitSignup}>
          <input
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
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
            placeholder="Password (min 6 chars)"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            minLength={6}
            required
          />
          <select
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            value={form.role}
            onChange={(event) => setForm({ ...form, role: event.target.value })}
          >
            <option value="tenant">Tenant</option>
            <option value="manager">Manager</option>
            <option value="support">Support</option>
          </select>

          {error ? <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p> : null}

          <button
            className="w-full rounded-xl bg-brand-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-70"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-4 text-center text-xs text-slate-500">
          Already have an account?{' '}
          <Link className="font-semibold text-brand-700" to="/login/user">
            Login
          </Link>
        </div>
      </div>
    </section>
  )
}

export default SignupPage
