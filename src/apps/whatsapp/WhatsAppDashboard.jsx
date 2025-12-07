import { useState } from 'react'
import Header from '../../components/Header'
import Sidebar from '../../components/Sidebar'
import KPICard from '../../components/KPICard'
import { Tabs } from '../../components/Tabs'
import ChatPanel from './ChatPanel'
import { useTheme } from '../../lib/useTheme'
import { chats, messages } from '../../lib/mockData'

export default function WhatsAppDashboard() {
  const { dark, setDark } = useTheme()
  const [tab, setTab] = useState('New')
  const [active, setActive] = useState(chats[0])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header title="WhatsApp Commerce Support" subtitle="Clean SaaS UI · light/dark" dark={dark} setDark={setDark}
        right={<input placeholder="Search…" className="hidden rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 md:block dark:border-slate-700 dark:bg-slate-900" />} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar active="conversations" />
        <main className="w-full p-4 md:p-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <KPICard label="Active conversations" value="128" trend={8} />
            <KPICard label="CSAT" value="4.7 ★" trend={2} />
            <KPICard label="Resolutions today" value="86" trend={5} />
            <KPICard label="Return labels" value="24" trend={-3} />
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
            <section className="md:col-span-3">
              <div className="mb-2 flex items-center justify-between">
                <Tabs
                  tabs={[{ label: 'New', value: 'New' }, { label: 'Pending', value: 'Pending' }, { label: 'Resolved', value: 'Resolved' }]}
                  value={tab}
                  onChange={setTab}
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
                {chats.filter((c) => c.tag === tab).map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setActive(c)}
                    className="flex w-full items-start justify-between gap-3 border-b border-slate-100 px-3 py-3 text-left hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
                  >
                    <div>
                      <div className="text-sm font-medium">{c.name}</div>
                      <div className="text-xs text-slate-500">{c.preview}</div>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">{c.time}</span>
                  </button>
                ))}
              </div>
            </section>
            <section className="md:col-span-6">
              <ChatPanel initialMessages={messages} />
            </section>
            <section className="md:col-span-3">
              <div className="space-y-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold">Ava Patel</div>
                      <div className="text-xs text-slate-500">ava@example.com · +1 555‑0142</div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">VIP</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full border border-slate-200 px-2 py-0.5 text-xs dark:border-slate-700">Last order: 10483</span>
                    <span className="rounded-full border border-slate-200 px-2 py-0.5 text-xs dark:border-slate-700">AOV: $78</span>
                    <span className="rounded-full border border-slate-200 px-2 py-0.5 text-xs dark:border-slate-700">Returning</span>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-sm font-medium">Order lookup</div>
                  <div className="mt-2 flex gap-2">
                    <input placeholder="Order number" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900" />
                    <button className="rounded-lg bg-brand-600 px-3 py-2 text-sm text-white shadow-soft hover:bg-brand-500">Check</button>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-sm font-medium">Quick actions</div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {['Issue refund', 'Create return', 'Send tracking', 'Assign agent'].map((a) => (
                      <button key={a} className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
