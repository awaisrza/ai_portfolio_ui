const items = [
  { key: 'conversations', label: 'Conversations' },
  { key: 'orders', label: 'Orders' },
  { key: 'agents', label: 'Agents' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'settings', label: 'Settings' },
]
export default function Sidebar({ active = 'conversations', onSelect }) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 md:block">
      <nav className="space-y-1 p-3">
        {items.map((it) => (
          <button
            key={it.key}
            onClick={() => onSelect?.(it.key)}
            className={`w-full rounded-lg px-3 py-2 text-left text-sm transition
              ${active === it.key
                ? 'bg-brand-50 text-brand-600 dark:bg-slate-800 dark:text-white'
                : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'}`}
          >
            {it.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
