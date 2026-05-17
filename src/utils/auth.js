import { storageKeys, readJSON, writeJSON } from './storage'

export function getAccounts() {
  return readJSON(storageKeys.accounts, [])
}

export function saveAccounts(accounts) {
  writeJSON(storageKeys.accounts, accounts)
}

function normalizeUsername(username) {
  return String(username || '').trim().toLowerCase()
}

// Demo-only: passwords stored in localStorage. In real apps, never do this.
export function signup({ username, password }) {
  const u = normalizeUsername(username)
  const p = String(password || '')

  if (!u) return { ok: false, error: 'Username is required' }
  if (p.length < 4) return { ok: false, error: 'Password must be at least 4 characters' }

  const accounts = getAccounts()
  if (accounts.some((a) => a.username === u)) {
    return { ok: false, error: 'Username already exists' }
  }

  accounts.push({ username: u, password: p })
  saveAccounts(accounts)
  return { ok: true }
}

export function login({ username, password }) {
  const u = normalizeUsername(username)
  const p = String(password || '')

  if (!u) return { ok: false, error: 'Username is required' }
  if (!p) return { ok: false, error: 'Password is required' }

  const accounts = getAccounts()
  const found = accounts.find((a) => a.username === u)
  if (!found) return { ok: false, error: 'Invalid username or password' }
  if (found.password !== p) return { ok: false, error: 'Invalid username or password' }

  return { ok: true, username: found.username }
}

