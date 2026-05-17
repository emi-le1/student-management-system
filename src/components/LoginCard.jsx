import { useMemo, useState } from 'react'
import { login, signup } from '../utils/auth'
import { createSession } from '../utils/session'

export default function LoginCard({ onLoggedIn }) {
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const title = useMemo(() => {
    return mode === 'login' ? 'Welcome back' : 'Create account'
  }, [mode])

  function onSubmit(e) {
    e.preventDefault()
    setError('')

    if (mode === 'login') {
      const res = login({ username, password })
      if (!res.ok) {
        setError(res.error)
        return
      }

      createSession({ username: res.username })
      onLoggedIn(res.username)
      return
    }

    const res = signup({ username, password })
    if (!res.ok) {
      setError(res.error)
      return
    }

    // after signup, switch to login for simplicity
    setMode('login')
    setPassword('')
  }

  return (
    <div className="min-h-[70svh] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {title}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Manage students after signing in.
        </p>

        <form onSubmit={onSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Username
            </label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-0 transition focus:border-purple-500 focus:ring-4 focus:ring-purple-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-purple-900"
              placeholder="e.g. student1"
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-0 transition focus:border-purple-500 focus:ring-4 focus:ring-purple-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-purple-900"
              placeholder="••••"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              required
            />
          </div>

          {error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-200">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-xl bg-purple-600 px-4 py-2 font-semibold text-white transition hover:bg-purple-700 active:scale-[0.99]"
          >
            {mode === 'login' ? 'Login' : 'Create account'}
          </button>

          <button
            type="button"
            onClick={() => {
              setError('')
              setMode((m) => (m === 'login' ? 'signup' : 'login'))
            }}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            {mode === 'login' ? 'Create new account' : 'I already have an account'}
          </button>
        </form>
      </div>
    </div>
  )
}

