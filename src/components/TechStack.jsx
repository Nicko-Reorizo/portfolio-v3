import { stackGroups } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function TechStack() {
  return (
    <section id="stack" className="bg-paper px-4 py-24 text-ink sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="grid gap-5 border-t border-ink/15 pt-5 sm:grid-cols-[6rem_1fr] sm:gap-8">
            <div className="font-mono text-[11px] tracking-micro text-ink/50">02</div>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div><p className="mb-2 text-[10px] font-medium uppercase tracking-micro text-ink/50">The toolkit</p><h2 className="max-w-3xl text-4xl font-medium leading-[0.94] tracking-[-0.055em] sm:text-5xl lg:text-6xl">Built from the interface to the data layer.</h2></div>
              <p className="max-w-xs text-sm leading-relaxed text-ink/60">Tools I use to turn rough ideas into considered, working applications.</p>
            </div>
          </div>
        </Reveal>
        <div className="mt-16 border-t border-ink/15">
          {stackGroups.map((group, index) => (
            <Reveal key={group.label} delay={index * 90}>
              <div className="grid gap-5 border-b border-ink/15 py-6 md:grid-cols-[23%_1fr] md:items-start">
                <p className="text-[10px] font-medium uppercase tracking-micro text-ink/50">{String(index + 1).padStart(2, '0')} — {group.label}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-8">
                  {group.items.map((item) => <span key={item} className="text-2xl font-medium tracking-[-0.05em] sm:text-3xl">{item}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
