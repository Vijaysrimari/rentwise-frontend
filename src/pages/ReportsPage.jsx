import { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import PageHeader from '../components/PageHeader'

const monthlyCollections = [
  { month: 'Jan', expected: 58000, collected: 54000 },
  { month: 'Feb', expected: 59000, collected: 57100 },
  { month: 'Mar', expected: 60500, collected: 59400 },
  { month: 'Apr', expected: 62000, collected: 59800 },
  { month: 'May', expected: 62500, collected: 61300 },
  { month: 'Jun', expected: 63500, collected: 62400 },
]

const maintenanceCosts = [
  { category: 'Electrical', amount: 3800 },
  { category: 'Plumbing', amount: 5400 },
  { category: 'HVAC', amount: 4200 },
  { category: 'General', amount: 3100 },
]

function ReportsPage() {
  const collectionRate = useMemo(() => {
    const totals = monthlyCollections.reduce(
      (accumulator, current) => {
        accumulator.expected += current.expected
        accumulator.collected += current.collected
        return accumulator
      },
      { expected: 0, collected: 0 },
    )

    if (totals.expected === 0) {
      return '0.0'
    }

    return ((totals.collected / totals.expected) * 100).toFixed(1)
  }, [])

  return (
    <section>
      <PageHeader title="Reports" subtitle="Interactive analytics for cash flow, collections, and maintenance spend." />

      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <article className="glass-card p-5 fade-up">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-500">Collection Rate</p>
          <p className="mt-2 text-3xl font-semibold text-brand-900">{collectionRate}%</p>
        </article>
        <article className="glass-card p-5 fade-up">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-500">Expected Revenue</p>
          <p className="mt-2 text-3xl font-semibold text-brand-900">$365K</p>
        </article>
        <article className="glass-card p-5 fade-up">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-500">Maintenance Spend</p>
          <p className="mt-2 text-3xl font-semibold text-brand-900">$16.5K</p>
        </article>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="glass-card p-4 sm:p-5">
          <h2 className="mb-4 text-sm font-semibold text-brand-900">Expected vs Collected</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyCollections}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 5" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                <Line type="monotone" dataKey="expected" stroke="#0f5ea8" strokeWidth={2} />
                <Line type="monotone" dataKey="collected" stroke="#14b8a6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="glass-card p-4 sm:p-5">
          <h2 className="mb-4 text-sm font-semibold text-brand-900">Maintenance Cost by Type</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={maintenanceCosts}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 5" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                <Bar dataKey="amount" fill="#0f5ea8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>
    </section>
  )
}

export default ReportsPage
