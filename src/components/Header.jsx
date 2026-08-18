import { navigation } from '../data/portfolio'

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-white/10 bg-ink/75 px-4 py-3 backdrop-blur-xl sm:px-5">
        <a href="#top" aria-label="Back to top" className="group flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-signal text-[10px] font-bold tracking-tighter text-ink transition-transform duration-300 group-hover:rotate-12">NR</span>
          <span className="hidden text-xs font-medium tracking-tight text-paper sm:block">Nicko Reorizo</span>
        </a>
        <nav aria-label="Primary navigation" className="flex items-center gap-1">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-3 py-1.5 text-[11px] font-medium text-mist transition hover:bg-white/10 hover:text-paper sm:px-4">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="ml-1 rounded-full bg-paper px-3.5 py-1.5 text-[11px] font-semibold text-ink transition hover:bg-signal sm:px-4">
            Let&apos;s talk
          </a>
        </nav>
      </div>
    </header>
  )
}
