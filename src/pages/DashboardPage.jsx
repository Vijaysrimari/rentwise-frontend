import { Building2, Wrench, WalletCards } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Area, AreaChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { useAuth } from '../context/useAuth'
import { dashboardApi } from '../services/api'

const defaultOverview = {
  stats: {
    occupiedAssets: 0,
    revenue: 0,
    pendingMaintenance: 0,
  },
  revenueTrend: [],
  occupancySplit: [],
}

function DashboardPage() {
  const [overview, setOverview] = useState(defaultOverview)
  const { user } = useAuth()

  useEffect(() => {
    const loadOverview = async () => {
      try {
        const { data } = await dashboardApi.getOverview(user?._id)
        setOverview(data)
      } catch (error) {
        console.error('Unable to fetch dashboard metrics:', error)
      }
    }

    loadOverview()
  }, [user])

  return (
    <section>
      <PageHeader
        title="Dashboard"
        subtitle="Track occupancy, monthly cash flow, and maintenance health in one place."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Occupied Assets"
          value={overview.stats.occupiedAssets}
          trend="Strong occupancy this month"
          icon={Building2}
        />
        <StatCard
          label="Revenue"
          value={`$${Number(overview.stats.revenue).toLocaleString()}`}
          trend="Collection rate up 8%"
          icon={WalletCards}
        />
        <StatCard
          label="Pending Maintenance"
          value={overview.stats.pendingMaintenance}
          trend="Prioritize high-value units"
          icon={Wrench}
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <article className="glass-card fade-up p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-brand-900 sm:text-base">Revenue Trend</h2>
            <span className="text-xs text-slate-500">Last 6 months</span>
          </div>
          <div className="h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={overview.revenueTrend}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f5ea8" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0f5ea8" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 5" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                <Area type="monotone" dataKey="revenue" stroke="#0f5ea8" fill="url(#revenueGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="glass-card fade-up p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-brand-900 sm:text-base">Occupancy Split</h2>
            <span className="text-xs text-slate-500">Current cycle</span>
          </div>
          <div className="h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={overview.occupancySplit}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  fill="#0f5ea8"
                  label
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>
    </section>
  )
}

export default DashboardPage
