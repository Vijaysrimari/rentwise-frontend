import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { useAuth } from '../context/useAuth'
import { assetsApi } from '../services/api'

const initialForm = {
  name: '',
  location: '',
  status: 'occupied',
  imageUrl: '',
  rentAmount: '',
}

function AssetsPage() {
  const [assets, setAssets] = useState([])
  const [form, setForm] = useState(initialForm)
  const { user } = useAuth()

  const loadAssets = async () => {
    try {
      const { data } = await assetsApi.list(user?._id)
      setAssets(data)
    } catch (error) {
      console.error('Unable to fetch assets:', error)
    }
  }

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const { data } = await assetsApi.list(user?._id)
        setAssets(data)
      } catch (error) {
        console.error('Unable to fetch assets:', error)
      }
    }

    fetchAssets()
  }, [user])

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await assetsApi.create({ ...form, rentAmount: Number(form.rentAmount), userId: user?._id })
      setForm(initialForm)
      loadAssets()
    } catch (error) {
      console.error('Unable to create asset:', error)
    }
  }

  const removeAsset = async (id) => {
    try {
      await assetsApi.remove(id)
      loadAssets()
    } catch (error) {
      console.error('Unable to remove asset:', error)
    }
  }

  const columns = [
    {
      key: 'image',
      header: 'Image',
      render: (row) => (
        <img
          src={row.imageUrl || 'https://via.placeholder.com/80x56?text=No+Image'}
          alt={row.name}
          className="h-12 w-16 rounded-lg object-cover"
        />
      ),
    },
    { key: 'name', header: 'Asset Name' },
    { key: 'location', header: 'Location' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${row.status === 'occupied' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
          {row.status}
        </span>
      ),
    },
    {
      key: 'rentAmount',
      header: 'Rent',
      render: (row) => `$${Number(row.rentAmount).toLocaleString()}`,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <button className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-medium text-rose-600" onClick={() => removeAsset(row._id)}>
          Delete
        </button>
      ),
    },
  ]

  return (
    <section>
      <PageHeader title="Assets" subtitle="Manage your inventory of rental units and commercial assets." />

      <div className="mb-6 glass-card fade-up p-4 sm:p-5">
        <h2 className="mb-4 text-sm font-semibold text-brand-900">Add Asset</h2>
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Asset Name"
            required
          />
          <input
            value={form.location}
            onChange={(event) => setForm({ ...form, location: event.target.value })}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Location"
            required
          />
          <input
            value={form.imageUrl}
            onChange={(event) => setForm({ ...form, imageUrl: event.target.value })}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Image URL"
          />
          <select
            value={form.status}
            onChange={(event) => setForm({ ...form, status: event.target.value })}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="occupied">Occupied</option>
            <option value="vacant">Vacant</option>
            <option value="maintenance">Maintenance</option>
          </select>
          <input
            value={form.rentAmount}
            onChange={(event) => setForm({ ...form, rentAmount: event.target.value })}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Monthly Rent"
            type="number"
            min="0"
            required
          />
          <button className="rounded-xl bg-brand-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-900 sm:col-span-2 lg:col-span-4">
            Save Asset
          </button>
        </form>
      </div>

      <DataTable columns={columns} rows={assets} emptyMessage="No assets yet. Add your first unit above." />
    </section>
  )
}

export default AssetsPage
