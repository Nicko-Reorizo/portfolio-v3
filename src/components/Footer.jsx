export default function Footer() {
  return (
    <footer className="bg-ink px-4 py-5 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 text-[10px] uppercase tracking-micro text-mist sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Nicko Reorizo</span><span>Designed & built with React + Tailwind CSS</span></div>
    </footer>
  )
}
