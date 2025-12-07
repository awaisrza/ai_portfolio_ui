import { useState } from 'react'
import Toast from '../../components/Toast'

const productCards = [
  { id: 'p1', title: 'Soft Cotton Tee', price: '$28', img: '', cta: 'Add to cart' },
  { id: 'p2', title: 'Denim Jacket', price: '$88', img: '', cta: 'View details' },
]

export default function ChatPanel({ initialMessages = [] }) {
  const [msgs, setMsgs] = useState(initialMessages)
  const [text, setText] = useState('')
  const [toast, setToast] = useState(false)

  const send = () => {
    if (!text.trim()) return
    setMsgs([...msgs, { id: Date.now(), from: 'user', text }])
    setText('')
    setToast(true)
  }

  return (
    <div className="flex h-[70vh] flex-col rounded-xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2 dark:border-slate-800">
        <div className="text-sm font-medium">Chat — Ava Patel</div>
        <div className="text-xs text-slate-500">WhatsApp</div>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto p-4">
        {msgs.map((m) => (
          <div key={m.id} className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm ${m.from === 'user'
              ? 'ml-auto bg-brand-50 text-slate-900 dark:bg-slate-800 dark:text-slate-100'
              : 'bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-slate-100'}`}>
            {m.text}
          </div>
        ))}
        <div className="mt-3 flex gap-3 overflow-x-auto">
          {productCards.map((p) => (
            <div key={p.id} className="min-w-[180px] rounded-xl border border-slate-200 bg-white p-3 shadow-soft dark:border-slate-700 dark:bg-slate-900">
              <div className="h-24 w-full rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700" />
              <div className="mt-2 text-sm font-medium">{p.title}</div>
              <div className="text-xs text-slate-500">{p.price}</div>
              <button className="mt-2 w-full rounded-lg bg-brand-600 px-3 py-1.5 text-sm text-white shadow-soft hover:bg-brand-500">
                {p.cta}
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {['Order status', 'Create return', 'Change address', 'Talk to agent'].map((q) => (
            <button key={q} className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
              {q}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-slate-800">
        <button className="rounded-lg border border-slate-200 px-2 py-1 text-sm dark:border-slate-700">＋</button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a reply…"
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900"
        />
        <button onClick={send} className="rounded-lg bg-brand-600 px-4 py-2 text-sm text-white shadow-soft hover:bg-brand-500">Send</button>
      </div>
      <Toast show={toast} onHide={() => setToast(false)} message="Reply sent" />
    </div>
  )
}
