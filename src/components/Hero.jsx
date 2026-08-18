import { ArrowDownRight, Github, Linkedin, Mail } from './Icons'

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Nicko-Reorizo', Icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nicko-r-reorizo-15b689326/', Icon: Linkedin },
  { label: 'Email', href: 'mailto:nickoreorizo14@gmail.com', Icon: Mail },
]

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen overflow-hidden px-4 pb-12 pt-20 sm:px-6 sm:pt-32 lg:px-10">
      {/* <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" /> */}
      <div className="hero-grain pointer-events-none absolute inset-0" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 text-center sm:gap-10">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center py-10">
          <p className="mb-3 text-[20px] font-bold uppercase tracking-micro text-signal">
            
          </p>
          <div className="mb-5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-micro text-mist">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
           Full-Stack Web Developer
          </div>

          <h1 className="text-[clamp(4.2rem,12.2vw,12.5rem)] font-medium leading-[0.77] tracking-[-0.03em] text-paper">
            Nicko <span className="text-paper/55">Reorizo</span>
          </h1>

          <p className="mt-10 max-w-2xl text-lg leading-[1.38] tracking-[-0.025em] text-paper/85 sm:text-xl lg:text-2xl">
            I build responsive React web applications with integrated APIs, databases, and backend functionality, focusing on clean interfaces, efficient systems, and reliable user experiences.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6  border-line pt-6">
          <div className="w-full grid grid-cols-2 max-w-4xl gap-0 border-line text-left">
            <div className="border-line py-4 pr-3 sm:py-5 sm:pr-6">
              <p className="mb-2 font-mono text-[10px] tracking-micro text-signal">01</p>
              <p className="text-[clamp(1rem,2vw,1.45rem)] font-medium leading-[1.05] tracking-[-0.045em] text-paper">
                React + Node.js<br />Full-Stack Development
              </p>
            </div>
            <div className="py-4 pl-3 sm:py-5 sm:pl-6 text-right">
              <p className="mb-2 font-mono text-[10px] tracking-micro text-signal">02</p>
              <p className="text-[clamp(1rem,2vw,1.45rem)] font-medium leading-[1.05] tracking-[-0.045em] text-paper">
                API &amp;<br />Backend Development
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-3 border-t border-line w-full pt-6 sm:pt-4 sm:justify-end">
            <a href="#work" className="group inline-flex items-center gap-2 text-sm font-medium text-paper transition hover:text-signal">
              Explore selected work
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                <ArrowDownRight size={15} strokeWidth={1.7} />
              </span>
            </a>
            <div className="flex gap-2 border-l border-line pl-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-mist transition hover:border-signal hover:bg-signal hover:text-ink">
                  <Icon size={15} strokeWidth={1.7} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
