import Header from '../../components/Header'
import Sidebar from '../../components/Sidebar'
import CallPanel from './CallPanel'
import { useTheme } from '../../lib/useTheme'
import { useState } from 'react'

export default function VoiceDashboard() {
  const { dark, setDark } = useTheme()
  const [slot, setSlot] = useState('11:00 AM')
  const slots = ['10:30 AM', '11:00 AM', '01:30 PM', '02:30 PM']

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1220] to-[#0b1220] text-white [--tw-gradient-to:transparent] dark:from-[#0b1220] dark:to-[#0b1220]">
      <Header title="Real‑Estate Voice Appointment Setter" subtitle="Premium console · navy/gold" dark={dark} setDark={setDark}
        right={<div className="rounded-lg border border-yellow-500/40 px-3 py-1.5 text-xs text-yellow-200">Availability: Online</div>} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar active="analytics" />
        <main className="w-full space-y-4 p-4 md:p-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {['Calls today','Booked','AHT','Qualification','Conversion'].map((k, i) => (
              <div key={k} className="rounded-xl border border-slate-700/50 bg-slate-900/40 p-4 shadow-card">
                <div className="text-xs text-slate-300">{k}</div>
                <div className={`mt-1 text-2xl font-semibold ${i==1?'text-[#d4af37]':''}`}>{['42','17','2m 18s','63%','31%'][i]}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <section className="md:col-span-7 space-y-4">
              <CallPanel />
              <div className="rounded-2xl border border-slate-700/50 bg-slate-900/40 p-4 shadow-card">
                <div className="mb-2 text-sm font-medium text-white">Live Transcription</div>
                <div className="h-48 overflow-auto rounded-lg border border-slate-700/50 bg-black/20 p-3 text-sm leading-relaxed text-slate-200">
                  [00:00] AI: Hi Emily! Calling about the Maple Street listing—still a good time?<br />
                  [00:07] Emily: Yes, I have a minute.<br />
                  [00:15] AI: Great. What’s your budget and preferred move‑in date?<br />
                  [00:28] Emily: Under $800k, next 2–3 months.
                </div>
              </div>
            </section>
            <section className="md:col-span-5 space-y-4">
              <div className="rounded-2xl border border-slate-700/50 bg-slate-900/40 p-4 shadow-card">
                <div className="mb-2 text-sm font-medium text-white">Lead Details</div>
                <div className="text-sm text-slate-200">Emily Chen · emily@example.com · +1 555‑1023</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['$800k','2–3 months','Midtown'].map(t => (
                    <span key={t} className="rounded-full border border-yellow-500/30 px-2 py-1 text-xs text-yellow-200">{t}</span>
                  ))}
                </div>
                <div className="mt-3">
                  <label className="mb-1 block text-xs text-slate-300">AI Notes</label>
                  <textarea className="w-full rounded-lg border border-slate-700/50 bg-black/20 p-2 text-sm text-slate-100" rows={4}
                    defaultValue="Qualified buyer. Prefers weekend showings. Favors south-facing units."></textarea>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-700/50 bg-slate-900/40 p-4 shadow-card">
                <div className="mb-2 text-sm font-medium text-white">Schedule</div>
                <div className="grid grid-cols-2 gap-2">
                  {slots.map((s) => (
                    <button key={s} onClick={() => setSlot(s)}
                      className={`rounded-lg border px-3 py-2 text-sm transition ${slot===s?'border-yellow-500 bg-yellow-500/10 text-yellow-200':'border-slate-700/50 text-slate-200 hover:bg-white/5'}`}>
                      {s}
                    </button>
                  ))}
                </div>
                <button className="mt-3 w-full rounded-lg border border-yellow-500 bg-yellow-500/90 px-3 py-2 text-sm font-medium text-black hover:bg-yellow-500">Book Appointment</button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
