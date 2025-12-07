import { useEffect } from 'react'
export default function Toast({ message, show, onHide }) {
  useEffect(() => {
    if (!show) return
    const t = setTimeout(onHide, 2000)
    return () => clearTimeout(t)
  }, [show, onHide])
  return (
    <div className={`pointer-events-none fixed bottom-4 left-1/2 z-50 -translate-x-1/2 transition
      ${show ? 'opacity-100' : 'opacity-0'} `}>
      <div className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white shadow-card dark:bg-black">
        {message}
      </div>
    </div>
  )
}
