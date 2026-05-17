export default function StudentsTable({ students, onEdit, onDelete }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/70 p-3 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/40">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="text-left text-sm text-slate-700 dark:text-slate-200">
              <th className="px-3 py-2 font-semibold">Name</th>
              <th className="px-3 py-2 font-semibold">Age</th>
              <th className="px-3 py-2 font-semibold">Class</th>
              <th className="px-3 py-2 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {students.map((s) => (
              <tr key={s.id} className="text-sm text-slate-900 dark:text-slate-100">
                <td className="px-3 py-3">
                  <div className="font-semibold">{s.name}</div>
                </td>
                <td className="px-3 py-3">{s.age}</td>
                <td className="px-3 py-3">{s.className}</td>
                <td className="px-3 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(s)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(s.id)}
                      className="rounded-xl bg-red-600 px-3 py-1.5 font-semibold text-white transition hover:bg-red-700 active:scale-[0.99]"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {students.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-3 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                  No students yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  )
}

