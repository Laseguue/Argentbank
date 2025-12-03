const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1'
const TOKEN_STORAGE_KEY = 'authToken'

function getToken() {
  return window.localStorage.getItem(TOKEN_STORAGE_KEY)
}

function setToken(token) {
  if (token) {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token)
  } else {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY)
  }
}

function clearToken() {
  window.localStorage.removeItem(TOKEN_STORAGE_KEY)
}

async function request(path, { method = 'GET', body, headers = {}, auth = false } = {}) {
  const finalHeaders = { 'Content-Type': 'application/json', ...headers }
  if (auth) {
    const token = getToken()
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`
    }
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: finalHeaders,
    body: body ? JSON.stringify(body) : undefined
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const message = data?.message || 'Une erreur est survenue.'
    const error = new Error(message)
    error.status = res.status
    error.body = data
    throw error
  }
  return data
}

// Auth endpoints
async function signup({ email, password, firstName, lastName }) {
  return request('/user/login', {
    method: 'POST',
    body: { email, password, firstName, lastName }
  })
}

async function login({ email, password }) {
  const result = await request('/user/login', {
    method: 'POST',
    body: { email, password }
  })
  const token = result?.body?.token || result?.token
  if (token) setToken(token)
  return result
}

// Profile endpoints (protected)
async function getProfile() {
  // API expects POST /user/user
  return request('/user/user', { method: 'POST', auth: true })
}

async function updateProfile({ firstName, lastName }) {
  return request('/user/user', {
    method: 'PUT',
    body: { firstName, lastName },
    auth: true
  })
}

export {
  BASE_URL,
  getToken,
  setToken,
  clearToken,
  request,
  signup,
  login,
  getProfile,
  updateProfile
}


