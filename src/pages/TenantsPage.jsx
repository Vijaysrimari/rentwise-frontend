import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { tenantsApi } from '../services/api'

const initialTenant = {
  fullName: '',
  email: '',
  phone: '',
  unit: '',
}

function TenantsPage() {
  const [tenants, setTenants] = useState([])
  const [form, setForm] = useState(initialTenant)

  const loadTenants = async () => {
    try {
      const { data } = await tenantsApi.list()
      setTenants(data)
    } catch (error) {
      console.error('Unable to fetch tenants:', error)
    }
  }

  useEffect(() => {
    const fetchTenants = async () => {
      try {
        const { data } = await tenantsApi.list()
        setTenants(data)
      } catch (error) {
        console.error('Unable to fetch tenants:', error)
      }
    }

    fetchTenants()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await tenantsApi.create(form)
      setForm(initialTenant)
      loadTenants()
    } catch (error) {
      console.error('Unable to create tenant:', error)
    }
  }

  const columns = [
    { key: 'fullName', header: 'Tenant' },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone' },
    { key: 'unit', header: 'Unit' },
    {
      key: 'createdAt',
      header: 'Created',
      render: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
  ]

  return (
    <section>
      <PageHeader
        title="Tenant Portal"
        subtitle="Capture tenant requests quickly with simple forms and review the full roster below."
      />

      <div className="mb-6 glass-card fade-up p-4 sm:p-5">
        <h2 className="mb-4 text-sm font-semibold text-brand-900">Add Tenant</h2>
        <form className="grid gap-3 sm:grid-cols-2" onSubmit={handleSubmit}>
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Full Name"
            value={form.fullName}
            onChange={(event) => setForm({ ...form, fullName: event.target.value })}
            required
          />
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Phone"
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
            required
          />
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Assigned Unit"
            value={form.unit}
            onChange={(event) => setForm({ ...form, unit: event.target.value })}
            required
          />
          <button className="rounded-xl bg-brand-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-900 sm:col-span-2">
            Save Tenant
          </button>
        </form>
      </div>

      <DataTable columns={columns} rows={tenants} emptyMessage="No tenants have been added yet." />
    </section>
  )
}

export default TenantsPage
