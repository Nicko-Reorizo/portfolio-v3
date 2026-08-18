import { useState } from 'react'
import { Check, Clipboard, Github, Linkedin, Mail } from './Icons'
import Reveal from './Reveal'

const links = [
  { label: 'GitHub', href: 'https://github.com/Nicko-Reorizo', Icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nicko-r-reorizo-15b689326/', Icon: Linkedin },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const email = 'nickoreorizo14@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-signal px-4 py-24 text-ink sm:px-6 sm:py-32 lg:px-10">
      <div className="contact-rings pointer-events-none absolute -right-40 -top-64 h-[42rem] w-[42rem] rounded-full border border-ink/15" />
      <div className="relative mx-auto max-w-[1440px]">
        <Reveal>
          <p className="text-[10px] font-bold uppercase tracking-micro text-ink/60">05 — Contact</p>
          <div className="mt-6 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div><h2 className="max-w-4xl text-[clamp(3.7rem,9.5vw,9rem)] font-medium leading-[0.8] tracking-[-0.08em]">Let&apos;s make<br />something work.</h2><p className="mt-7 max-w-md text-base leading-relaxed text-ink/65">Have a project, an opportunity, or an idea that needs a clear digital home? I&apos;d like to hear about it.</p></div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <a href={`mailto:${email}`} className="group inline-flex items-center gap-3 text-xl font-medium tracking-[-0.04em] underline decoration-ink/25 underline-offset-4 transition hover:decoration-ink">{email}<Mail size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
              <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-[11px] font-semibold transition hover:bg-ink hover:text-signal">{copied ? <Check size={14} /> : <Clipboard size={14} />}{copied ? 'Email copied' : 'Copy email'}</button>
            </div>
          </div>
          <div className="mt-16 flex flex-wrap gap-2 border-t border-ink/15 pt-5">
            {links.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-[11px] font-semibold transition hover:bg-ink hover:text-signal"><Icon size={14} />{label}</a>)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
