export const storageKeys = {
  accounts: 'sms.accounts.v1',
  session: 'sms.session.v1',
  students: 'sms.students.v1',
}

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

