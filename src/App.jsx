import { useEffect, useMemo, useState } from 'react'
import LoginCard from './components/LoginCard'
import StudentFormCard from './components/StudentFormCard'
import StudentsTable from './components/StudentsTable'
import { getSession } from './utils/session'
import { getAccounts, signup } from './utils/auth'
import { storageKeys, readJSON, writeJSON } from './utils/storage'

function uid() {
  return String(Date.now()) + '-' + Math.random().toString(16).slice(2)
}

function getStudents() {
  return readJSON(storageKeys.students, [])
}

function saveStudents(students) {
  writeJSON(storageKeys.students, students)
}

export default function App() {
  const [sessionUser, setSessionUser] = useState(null)
  const [students, setStudents] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    const s = getSession()
    if (s) setSessionUser(s.username)
  }, [])

  useEffect(() => {
    if (!sessionUser) return
    setStudents(getStudents())
  }, [sessionUser])

  const isAuthed = useMemo(() => !!sessionUser, [sessionUser])

  function logout() {
    sessionStorage.removeItem(storageKeys.session)
    setSessionUser(null)
    setEditing(null)
  }

  function addOrUpdateStudent(data) {
    if (editing) {
      const next = students.map((s) => (s.id === editing.id ? { ...s, ...data } : s))
      setStudents(next)
      saveStudents(next)
      setEditing(null)
      return
    }

    const next = [
      ...students,
      {
        id: uid(),
        name: data.name,
        age: data.age,
        className: data.className,
      },
    ]
    setStudents(next)
    saveStudents(next)
  }

  function deleteStudent(id) {
    const next = students.filter((s) => s.id !== id)
    setStudents(next)
    saveStudents(next)
    if (editing?.id === id) setEditing(null)
  }

  function onEdit(s) {
    setEditing(s)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              Student Management System
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Add, edit, delete students with an interactive UI.
            </p>
          </div>

          {isAuthed ? (
            <div className="flex items-center gap-2">
              <div className="rounded-xl border border-slate-200 bg-white/60 px-3 py-2 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200">
                Logged in as <span className="font-semibold">{sessionUser}</span>
              </div>
              <button
                onClick={logout}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Logout
              </button>
            </div>
          ) : null}
        </header>

        {!isAuthed ? (
          <div className="mt-8">
            <LoginCard
              onLoggedIn={(username) => {
                setSessionUser(username)
                setStudents(getStudents())
              }}
            />
          </div>
        ) : (
          <main className="mt-8 grid gap-6 lg:grid-cols-[420px_1fr]">
            <StudentFormCard
              initialStudent={editing}
              onCancel={() => setEditing(null)}
              onSave={addOrUpdateStudent}
            />

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  Students
                </h2>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  Total: <span className="font-semibold text-slate-900 dark:text-slate-100">{students.length}</span>
                </div>
              </div>

              <StudentsTable
                students={students}
                onEdit={onEdit}
                onDelete={deleteStudent}
              />

              {students.length > 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-700 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200">
                  Tip: use <span className="font-semibold">Edit</span> to update a student.
                </div>
              ) : null}
            </div>
          </main>
        )}

        <footer className="mt-10 text-center text-xs text-slate-500 dark:text-slate-400">
          Demo app: accounts & data stored locally on this browser.
        </footer>
      </div>
    </div>
  )
}

