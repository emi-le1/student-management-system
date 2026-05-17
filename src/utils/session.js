import { storageKeys } from './storage'

export function createSession({ username }) {
  // session-based login (resets when tab is closed)
  const session = {
    username,
    createdAt: Date.now(),
  }
  sessionStorage.setItem(storageKeys.session, JSON.stringify(session))
}

export function getSession() {
  try {
    const raw = sessionStorage.getItem(storageKeys.session)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function clearSession() {
  sessionStorage.removeItem(storageKeys.session)
}

