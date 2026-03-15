const ACCOUNTS_KEY = 'rentwise_accounts'
const SESSION_KEY = 'rentwise_session'
const STAFF_ACCESS_EMAIL = 'owner@rentwise.com'
const STAFF_ROLES = new Set(['owner', 'manager'])

const seedAccounts = [
  {
    id: 'u_tenant_demo',
    name: 'Ramesh Kumar',
    email: 'ramesh@gmail.com',
    password: '12345678',
    role: 'tenant',
    isNew: false,
  },
  {
    id: 'u_owner_demo',
    name: 'Owner Demo',
    email: 'owner@rentwise.com',
    password: '12345678',
    role: 'owner',
    isNew: false,
  },
  {
    id: 'u_manager_demo',
    name: 'Manager Demo',
    email: STAFF_ACCESS_EMAIL,
    password: '12345678',
    role: 'manager',
    isNew: false,
  },
]

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getAccounts() {
  const existing = readJson(ACCOUNTS_KEY, null)
  if (existing && Array.isArray(existing)) {
    return existing
  }

  writeJson(ACCOUNTS_KEY, seedAccounts)
  return seedAccounts
}

export function createAccount({ name, email, password, role }) {
  const normalizedEmail = email.toLowerCase().trim()
  const accounts = getAccounts()

  if (STAFF_ROLES.has(role) && normalizedEmail !== STAFF_ACCESS_EMAIL) {
    const error = new Error(`Only ${STAFF_ACCESS_EMAIL} can be used for ${role} access.`)
    error.code = 'ROLE_EMAIL_RESTRICTED'
    throw error
  }

  const exists = accounts.some((item) => item.email === normalizedEmail && item.role === role)
  if (exists) {
    const error = new Error('An account with this email already exists for the selected role.')
    error.code = 'ACCOUNT_EXISTS'
    throw error
  }

  const account = {
    id: `u_${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    password,
    role,
    isNew: role === 'tenant',
  }

  writeJson(ACCOUNTS_KEY, [...accounts, account])
  return account
}

export function loginAccount({ email, password, role }) {
  const normalizedEmail = email.toLowerCase().trim()
  const accounts = getAccounts()

  if (STAFF_ROLES.has(role) && normalizedEmail !== STAFF_ACCESS_EMAIL) {
    throw new Error(`Use ${STAFF_ACCESS_EMAIL} to access the ${role} dashboard.`)
  }

  const account = accounts.find((item) => item.email === normalizedEmail && item.role === role)
  if (!account || account.password !== password) {
    throw new Error('Invalid credentials for selected role.')
  }

  const safeUser = {
    id: account.id,
    name: account.name,
    email: account.email,
    role: account.role,
    isNew: Boolean(account.isNew),
  }

  writeJson(SESSION_KEY, safeUser)
  return safeUser
}

export function getCurrentUser() {
  return readJson(SESSION_KEY, null)
}

export function clearCurrentUser() {
  localStorage.removeItem(SESSION_KEY)
}
