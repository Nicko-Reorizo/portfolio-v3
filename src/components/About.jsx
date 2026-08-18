import { Check } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const strengths = ['CRUD systems & business workflows', 'Authentication & role-aware access', 'REST APIs & database design', 'Responsive interface development']

export default function About() {
  return (
    <section id="about" className="px-4 py-24 sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <Reveal><SectionHeading number="03" eyebrow="About me" title="A builder who likes the whole picture." detail="I am currently expanding into cybersecurity and ethical hacking alongside full-stack development." /></Reveal>
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">
          <Reveal>
            <p className="max-w-2xl text-2xl leading-[1.22] tracking-[-0.04em] text-paper sm:text-3xl">
              I&apos;m a 3rd-year Full Stack Web Development student specializing in React, Tailwind CSS, Express.js, SQL, and REST APIs—with hands-on experience shipping database-driven applications.
            </p>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-mist">
              My approach is practical: understand the workflow, give people a clear path through it, and make the underlying system reliable. I also work with Git/GitHub, Firebase, Node.js, and Figma.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="border-t border-line">
              {strengths.map((strength, index) => (
                <div key={strength} className="flex items-center gap-4 border-b border-line py-4"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-signal/50 text-signal"><Check size={11} /></span><span className="text-base tracking-[-0.025em] text-paper">{strength}</span><span className="ml-auto font-mono text-[10px] text-mist">0{index + 1}</span></div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal>
          <div className="mt-24 grid gap-5 border-t border-line pt-5 sm:grid-cols-[6rem_1fr] sm:gap-8">
            <span className="font-mono text-[11px] tracking-micro text-signal">04</span>
            <div className="grid gap-4 sm:grid-cols-2"><div><p className="text-[10px] font-medium uppercase tracking-micro text-mist">Education</p><p className="mt-2 text-xl font-medium tracking-[-0.04em] text-paper">BS Information Technology</p><p className="mt-1 text-sm text-mist">Ateneo de Naga University</p></div><div className="sm:text-right"><p className="text-[10px] font-medium uppercase tracking-micro text-mist">Duration</p><p className="mt-2 text-xl font-medium tracking-[-0.04em] text-paper">2024 — 2028</p><p className="mt-1 text-sm text-mist">In progress</p></div></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
