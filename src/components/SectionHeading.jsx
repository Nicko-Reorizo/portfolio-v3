export default function SectionHeading({ number, eyebrow, title, detail }) {
  return (
    <div className="grid gap-5 border-t border-line pt-5 sm:grid-cols-[6rem_1fr] sm:gap-8">
      <div className="font-mono text-[11px] tracking-micro text-signal">{number}</div>
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-micro text-mist">{eyebrow}</p>
          <h2 className="max-w-3xl text-4xl font-medium leading-[0.94] tracking-[-0.055em] text-paper sm:text-5xl lg:text-6xl">
            {title}
          </h2>
        </div>
        {detail && <p className="max-w-xs text-sm leading-relaxed text-mist">{detail}</p>}
      </div>
    </div>
  )
}
