export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="inline-flex rounded-lg border border-slate-200 p-1 dark:border-slate-700">
      {tabs.map((t) => (
        <button
          key={t.value}
          onClick={() => onChange?.(t.value)}
          className={`rounded-md px-3 py-1.5 text-sm transition
            ${value === t.value
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
              : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
