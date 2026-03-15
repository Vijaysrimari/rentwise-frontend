import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { useAuth } from '../context/useAuth'
import { rentalsApi } from '../services/api'

function RentalsPage() {
  const [rentals, setRentals] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    const loadRentals = async () => {
      try {
        const { data } = await rentalsApi.list(user?._id)
        setRentals(data)
      } catch (error) {
        console.error('Unable to fetch rentals:', error)
      }
    }

    loadRentals()
  }, [user])

  const columns = [
    { key: 'assetName', header: 'Asset' },
    { key: 'tenantName', header: 'Tenant' },
    {
      key: 'startDate',
      header: 'Start Date',
      render: (row) => new Date(row.startDate).toLocaleDateString(),
    },
    {
      key: 'endDate',
      header: 'End Date',
      render: (row) => (row.endDate ? new Date(row.endDate).toLocaleDateString() : 'Ongoing'),
    },
    {
      key: 'rentAmount',
      header: 'Rent',
      render: (row) => `$${Number(row.rentAmount).toLocaleString()}`,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${row.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
          {row.status}
        </span>
      ),
    },
  ]

  return (
    <section>
      <PageHeader title="Rentals" subtitle="Monitor lease periods, active agreements, and payment expectations." />
      <DataTable columns={columns} rows={rentals} emptyMessage="No rental agreements found." />
    </section>
  )
}

export default RentalsPage
