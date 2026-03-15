import { useEffect, useMemo, useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { useAuth } from '../context/useAuth'
import { paymentsApi } from '../services/api'

const statusColors = {
  paid: '#0f5ea8',
  pending: '#14b8a6',
  late: '#f59e0b',
}

function PaymentsPage() {
  const [payments, setPayments] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    const loadPayments = async () => {
      try {
        const { data } = await paymentsApi.list(user?._id)
        setPayments(data)
      } catch (error) {
        console.error('Unable to fetch payment data:', error)
      }
    }

    loadPayments()
  }, [user])

  const summary = useMemo(() => {
    return payments.reduce(
      (accumulator, payment) => {
        accumulator[payment.status] = (accumulator[payment.status] || 0) + 1
        return accumulator
      },
      { paid: 0, pending: 0, late: 0 },
    )
  }, [payments])

  const chartData = [
    { name: 'Paid', value: summary.paid, color: statusColors.paid },
    { name: 'Pending', value: summary.pending, color: statusColors.pending },
    { name: 'Late', value: summary.late, color: statusColors.late },
  ]

  const columns = [
    { key: 'tenantName', header: 'Tenant' },
    { key: 'assetName', header: 'Asset' },
    {
      key: 'amount',
      header: 'Amount',
      render: (row) => `$${Number(row.amount).toLocaleString()}`,
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      render: (row) => new Date(row.dueDate).toLocaleDateString(),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-600">
          {row.status}
        </span>
      ),
    },
  ]

  return (
    <section>
      <PageHeader title="Payments" subtitle="Review tenant billing status and identify pending collections quickly." />

      <div className="mb-6 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <DataTable columns={columns} rows={payments} emptyMessage="No payment records available." />
        <article className="glass-card fade-up p-4 sm:p-5">
          <h2 className="mb-4 text-sm font-semibold text-brand-900">Status Breakdown</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} dataKey="value" innerRadius={60} outerRadius={92}>
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>
    </section>
  )
}

export default PaymentsPage
