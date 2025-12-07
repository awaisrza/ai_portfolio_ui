import { useState } from 'react'
import WhatsAppDashboard from './apps/whatsapp/WhatsAppDashboard'
import VoiceDashboard from './apps/voice/VoiceDashboard'
import RAGDashboard from './apps/rag/RAGDashboard'

export default function App() {
  const [route, setRoute] = useState('whatsapp')
  return (
    <div>
      <div className="sticky top-0 z-[100] w-full border-b border-slate-200 bg-white/70 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2">
          {['whatsapp','voice','rag'].map(r => (
            <button key={r} onClick={() => setRoute(r)}
              className={`rounded-lg px-3 py-1.5 text-sm ${route===r?'bg-brand-600 text-white':'border border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}`}>
              {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      {route === 'whatsapp' && <WhatsAppDashboard />}
      {route === 'voice' && <VoiceDashboard />}
      {route === 'rag' && <RAGDashboard />}
    </div>
  )
}
