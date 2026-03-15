import { Menu, X, LayoutDashboard, Building2, KeyRound, Users, BadgeDollarSign, BarChart3, ShieldCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

const navigation = [
  { label: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
  { label: 'Assets', path: '/app/assets', icon: Building2 },
  { label: 'Rentals', path: '/app/rentals', icon: KeyRound },
  { label: 'Tenants', path: '/app/tenants', icon: Users },
  { label: 'Payments', path: '/app/payments', icon: BadgeDollarSign },
  { label: 'Reports', path: '/app/reports', icon: BarChart3 },
  { label: 'Admin', path: '/app/admin', icon: ShieldCheck },
]

function Layout() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const currentDate = useMemo(() => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date())
  }, [])

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-[1500px]">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-72 transform border-r border-white/80 bg-white/92 p-6 shadow-soft backdrop-blur-md transition duration-300 lg:static lg:translate-x-0 ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-brand-500">RentWise</p>
              <p className="text-lg font-semibold text-brand-900">Asset Manager</p>
            </div>
            <button className="rounded-lg p-2 text-slate-500 lg:hidden" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>

          <nav className="space-y-2">
            {navigation
              .filter((item) => item.path !== '/app/admin' || user?.role === 'admin')
              .map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-gradient-to-r from-brand-700 to-brand-500 text-white shadow-md'
                        : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'
                    }`
                  }
                >
                  <Icon size={17} />
                  {item.label}
                </NavLink>
              )
              })}
          </nav>

          <div className="mt-8 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Signed in</p>
            <p className="mt-1 text-sm font-medium text-brand-900">{user?.name || 'Account User'}</p>
            <p className="text-xs text-slate-500">{user?.role || 'user'}</p>
            <button
              className="mt-3 w-full rounded-lg bg-brand-700 px-3 py-2 text-xs font-medium text-white transition hover:bg-brand-900"
              onClick={() => {
                logout()
                navigate('/', { replace: true })
              }}
            >
              Logout
            </button>
          </div>
        </aside>

        <div className="relative flex min-h-screen flex-1 flex-col px-4 pb-6 pt-4 sm:px-6 lg:px-8 lg:pt-8">
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-white/70 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-md sm:px-6">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Welcome back</p>
              <p className="text-sm font-medium text-slate-700 sm:text-base">{currentDate}</p>
            </div>
            <button
              className="rounded-xl bg-brand-700 p-2 text-white lg:hidden"
              onClick={() => setOpen((prev) => !prev)}
            >
              <Menu size={18} />
            </button>
          </div>

          <main className="flex-1">
            <Outlet />
          </main>
        </div>
      </div>

      {open ? <div className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden" onClick={() => setOpen(false)} /> : null}
    </div>
  )
}

export default Layout
