import Header from '../../components/Header'
import Sidebar from '../../components/Sidebar'
import KPICard from '../../components/KPICard'
import Modal from '../../components/Modal'
import { useTheme } from '../../lib/useTheme'
import { useState } from 'react'
import DocumentViewer from './DocumentViewer'

function ChatBubble({ from, children }) {
  const you = from === 'user'
  return (
    <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm ${you
      ? 'ml-auto bg-slate-100 dark:bg-slate-800'
      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}>
      {children}
    </div>
  )
}

export default function RAGDashboard() {
  const { dark, setDark } = useTheme()
  const [openAdmin, setOpenAdmin] = useState(false)
  const [q, setQ] = useState('')

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header title="RAG Helpdesk (Chat + KB)" subtitle="Tech-forward · citations · admin tools" dark={dark} setDark={setDark}
        right={<button onClick={() => setOpenAdmin(true)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">Open KB Admin</button>} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar active="settings" />
        <main className="w-full space-y-4 p-4 md:p-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <KPICard label="Top queries today" value="127" />
            <KPICard label="Unresolved topics" value="14" />
            <KPICard label="Average latency" value="1.2s" />
            <KPICard label="Docs indexed" value="1,234" />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <section className="md:col-span-7">
              <div className="flex h-[70vh] flex-col rounded-xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2 text-sm dark:border-slate-800">
                  <div>AI Helpdesk</div>
                  <div className="text-xs text-slate-500">Grounded answers with sources</div>
                </div>
                <div className="flex-1 space-y-2 overflow-y-auto p-4">
                  <ChatBubble>Hi! Ask about setup, pricing, or features. I’ll cite the exact doc I used.</ChatBubble>
                  <ChatBubble from="user">Does SSO work with Okta?</ChatBubble>
                  <ChatBubble>
                    Yes—SAML SSO with Okta is supported for Business/Enterprise. Enable it in Admin → Authentication → SSO and upload the IdP metadata XML.
                    <div className="mt-2 text-xs text-slate-500">
                      Sources: <a className="text-brand-600 hover:underline" href="#">docs/auth/sso-okta.md §Setup</a> · <a className="text-brand-600 hover:underline" href="#">changelog/1.4.md</a>
                    </div>
                  </ChatBubble>
                </div>
                <div className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-slate-800">
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask a question…"
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900" />
                  <button className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white shadow-soft hover:bg-emerald-500">Ask</button>
                  <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">Attach</button>
                </div>
              </div>
            </section>
            <section className="md:col-span-5 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-2 text-sm font-medium">Knowledge Base</div>
                <div className="flex gap-2">
                  <input placeholder="Add URL or upload file" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900" />
                  <button className="rounded-lg bg-brand-600 px-3 py-2 text-sm text-white hover:bg-brand-500">Ingest</button>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-lg border border-slate-200 p-2 dark:border-slate-700">docs/auth/sso-okta.md</div>
                  <div className="rounded-lg border border-slate-200 p-2 dark:border-slate-700">handbook/support-playbook.pdf</div>
                  <div className="rounded-lg border border-slate-200 p-2 dark:border-slate-700">changelog/1.4.md</div>
                </div>
              </div>
              <DocumentViewer />
            </section>
          </div>
        </main>
      </div>
      <Modal open={openAdmin} onClose={() => setOpenAdmin(false)} title="KB Admin — Settings">
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs text-slate-500">Vector DB</label>
            <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900">
              <option>Pinecone</option><option>FAISS</option><option>Chroma</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-xs text-slate-500">Chunk size</label>
              <input defaultValue={800} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900" />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-500">Overlap</label>
              <input defaultValue={80} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-500">Tags</label>
            <input placeholder="okta, sso, auth" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900" />
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={() => setOpenAdmin(false)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">Cancel</button>
            <button className="rounded-lg bg-emerald-600 px-3 py-2 text-sm text-white hover:bg-emerald-500">Rebuild Index</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
