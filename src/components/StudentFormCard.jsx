import { useEffect, useMemo, useState } from 'react'

export default function StudentFormCard({
  initialStudent,
  onCancel,
  onSave,
}) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [className, setClassName] = useState('')

  useEffect(() => {
    setName(initialStudent?.name || '')
    setAge(initialStudent?.age != null ? String(initialStudent.age) : '')
    setClassName(initialStudent?.className || '')
  }, [initialStudent])

  const title = useMemo(() => {
    return initialStudent ? 'Edit student' : 'Add student'
  }, [initialStudent])

  function submit(e) {
    e.preventDefault()
    const cleanName = String(name).trim()
    const cleanClass = String(className).trim()
    const cleanAge = Number(age)

    if (!cleanName) return
    if (!cleanClass) return
    if (!Number.isFinite(cleanAge) || cleanAge <= 0) return

    onSave({
      id: initialStudent?.id,
      name: cleanName,
      age: cleanAge,
      className: cleanClass,
    })
  }

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
        {title}
      </h2>

      <form onSubmit={submit} className="mt-4 grid gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-0 transition focus:border-purple-500 focus:ring-4 focus:ring-purple-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-purple-900"
            placeholder="e.g. John Doe"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Age
            </label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-0 transition focus:border-purple-500 focus:ring-4 focus:ring-purple-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-purple-900"
              placeholder="e.g. 16"
              min={1}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Class
            </label>
            <input
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-0 transition focus:border-purple-500 focus:ring-4 focus:ring-purple-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-purple-900"
              placeholder="e.g. 10A"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="rounded-xl bg-purple-600 px-4 py-2 font-semibold text-white transition hover:bg-purple-700 active:scale-[0.99]"
          >
            {initialStudent ? 'Save changes' : 'Add student'}
          </button>

          {initialStudent ? (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </div>
  )
}

