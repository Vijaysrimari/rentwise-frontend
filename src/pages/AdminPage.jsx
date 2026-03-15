import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { assetsApi, usersApi } from '../services/api'

const initialUser = {
  name: '',
  email: '',
  password: '',
  role: 'manager',
}

const initialAsset = {
  name: '',
  location: '',
  status: 'occupied',
  imageUrl: '',
  rentAmount: '',
}

function AdminPage() {
  const [users, setUsers] = useState([])
  const [assets, setAssets] = useState([])
  const [userForm, setUserForm] = useState(initialUser)
  const [assetForm, setAssetForm] = useState(initialAsset)

  const loadAdminData = async () => {
    try {
      const [usersResponse, assetsResponse] = await Promise.all([usersApi.list(), assetsApi.list()])
      setUsers(usersResponse.data)
      setAssets(assetsResponse.data)
    } catch (error) {
      console.error('Unable to load admin data:', error)
    }
  }

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [usersResponse, assetsResponse] = await Promise.all([usersApi.list(), assetsApi.list()])
        setUsers(usersResponse.data)
        setAssets(assetsResponse.data)
      } catch (error) {
        console.error('Unable to load admin data:', error)
      }
    }

    fetchAdminData()
  }, [])

  const createUser = async (event) => {
    event.preventDefault()
    try {
      await usersApi.create(userForm)
      setUserForm(initialUser)
      loadAdminData()
    } catch (error) {
      console.error('Unable to create user:', error)
    }
  }

  const removeUser = async (id) => {
    try {
      await usersApi.remove(id)
      loadAdminData()
    } catch (error) {
      console.error('Unable to remove user:', error)
    }
  }

  const createAsset = async (event) => {
    event.preventDefault()
    try {
      await assetsApi.create({ ...assetForm, rentAmount: Number(assetForm.rentAmount) })
      setAssetForm(initialAsset)
      loadAdminData()
    } catch (error) {
      console.error('Unable to create asset:', error)
    }
  }

  const removeAsset = async (id) => {
    try {
      await assetsApi.remove(id)
      loadAdminData()
    } catch (error) {
      console.error('Unable to remove asset:', error)
    }
  }

  const userColumns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role' },
    {
      key: 'action',
      header: 'Action',
      render: (row) => (
        <button className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-medium text-rose-600" onClick={() => removeUser(row._id)}>
          Delete
        </button>
      ),
    },
  ]

  const assetColumns = [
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
    { key: 'name', header: 'Asset' },
    { key: 'location', header: 'Location' },
    { key: 'status', header: 'Status' },
    {
      key: 'rentAmount',
      header: 'Rent',
      render: (row) => `$${Number(row.rentAmount).toLocaleString()}`,
    },
    {
      key: 'action',
      header: 'Action',
      render: (row) => (
        <button className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-medium text-rose-600" onClick={() => removeAsset(row._id)}>
          Delete
        </button>
      ),
    },
  ]

  return (
    <section>
      <PageHeader title="Admin Panel" subtitle="Control users and system assets with streamlined CRUD operations." />

      <div className="mb-6 glass-card p-4 sm:p-5 fade-up">
        <h2 className="mb-4 text-sm font-semibold text-brand-900">Create User</h2>
        <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={createUser}>
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Name"
            value={userForm.name}
            onChange={(event) => setUserForm({ ...userForm, name: event.target.value })}
            required
          />
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            type="email"
            placeholder="Email"
            value={userForm.email}
            onChange={(event) => setUserForm({ ...userForm, email: event.target.value })}
            required
          />
          <select
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            value={userForm.role}
            onChange={(event) => setUserForm({ ...userForm, role: event.target.value })}
          >
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
            <option value="support">Support</option>
          </select>
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            type="password"
            placeholder="Password"
            value={userForm.password}
            onChange={(event) => setUserForm({ ...userForm, password: event.target.value })}
          />
          <button className="rounded-xl bg-brand-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-900">
            Add User
          </button>
        </form>
        <p className="mt-2 text-xs text-slate-500">If password is empty, default password will be `changeMe123`.</p>
      </div>

      <div className="mb-6 glass-card p-4 sm:p-5 fade-up">
        <h2 className="mb-4 text-sm font-semibold text-brand-900">Create Asset</h2>
        <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={createAsset}>
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Asset Name"
            value={assetForm.name}
            onChange={(event) => setAssetForm({ ...assetForm, name: event.target.value })}
            required
          />
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Location"
            value={assetForm.location}
            onChange={(event) => setAssetForm({ ...assetForm, location: event.target.value })}
            required
          />
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="Image URL"
            value={assetForm.imageUrl}
            onChange={(event) => setAssetForm({ ...assetForm, imageUrl: event.target.value })}
          />
          <select
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            value={assetForm.status}
            onChange={(event) => setAssetForm({ ...assetForm, status: event.target.value })}
          >
            <option value="occupied">Occupied</option>
            <option value="vacant">Vacant</option>
            <option value="maintenance">Maintenance</option>
          </select>
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            type="number"
            placeholder="Monthly Rent"
            value={assetForm.rentAmount}
            onChange={(event) => setAssetForm({ ...assetForm, rentAmount: event.target.value })}
            required
          />
          <button className="rounded-xl bg-brand-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-900 sm:col-span-2 lg:col-span-4">
            Add Asset
          </button>
        </form>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-600">Users</h3>
          <DataTable columns={userColumns} rows={users} emptyMessage="No users yet." />
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-600">Assets Snapshot</h3>
          <DataTable columns={assetColumns} rows={assets} emptyMessage="No assets found." />
        </div>
      </div>
    </section>
  )
}

export default AdminPage
