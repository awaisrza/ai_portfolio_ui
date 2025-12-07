import { useState } from 'react'

function WaveBars({ active }) {
  return (
    <div className="flex h-12 items-end gap-1">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className={`w-1 rounded bg-[color:var(--bar)] transition-all duration-300`}
          style={{
            height: active ? `${8 + Math.abs(Math.sin(i)) * 32}px` : '8px',
            '--bar': i % 2 ? '#d4af37' : '#334155',
          }}
        />
      ))}
    </div>
  )
}

export default function CallPanel() {
  const [active, setActive] = useState(true)
  const [muted, setMuted] = useState(false)

  return (
    <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4 shadow-card dark:border-slate-800 dark:from-luxury.charcoal dark:to-slate-900">
      <div className="mb-2 text-sm font-medium">Voice Call — Maple Street Listing</div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <WaveBars active={active && !muted} />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button onClick={() => setActive((s) => !s)} className="rounded-lg bg-[color:var(--bg)] px-3 py-2 text-sm text-white shadow-soft" style={{ '--bg': '#0f172a' }}>
          {active ? 'End' : 'Start'}
        </button>
        <button onClick={() => setMuted((m) => !m)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
          {muted ? 'Unmute' : 'Mute'}
        </button>
        <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">Hold</button>
        <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">Record</button>
      </div>
    </div>
  )
}
