import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

export const dashboardApi = {
  getOverview: (userId) => api.get('/dashboard/overview', { params: userId ? { userId } : {} }),
}

export const assetsApi = {
  list: (userId) => api.get('/assets', { params: userId ? { userId } : { limit: 50 } }),
  create: (payload) => api.post('/assets', payload),
  remove: (id) => api.delete(`/assets/${id}`),
}

export const rentalsApi = {
  list: (userId) => api.get('/rentals', { params: userId ? { userId } : {} }),
  create: (payload) => api.post('/rentals', payload),
}

export const tenantsApi = {
  list: () => api.get('/tenants'),
  create: (payload) => api.post('/tenants', payload),
}

export const usersApi = {
  list: () => api.get('/users'),
  create: (payload) => api.post('/users', payload),
  remove: (id) => api.delete(`/users/${id}`),
}

export const authApi = {
  loginUser: (payload) => api.post('/auth/login/user', payload),
  loginAdmin: (payload) => api.post('/auth/login/admin', payload),
  signup: (payload) => api.post('/auth/signup', payload),
}

export const paymentsApi = {
  list: (userId) => api.get('/payments', { params: userId ? { userId } : {} }),
}

export default api
