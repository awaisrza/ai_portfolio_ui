import ThemeToggle from './ThemeToggle'
export default function Header({ title, subtitle, right, dark, setDark }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h1>
          {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {right}
          <ThemeToggle dark={dark} setDark={setDark} />
          <div className="ml-2 h-8 w-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-600 shadow-card" />
        </div>
      </div>
    </header>
  )
}
