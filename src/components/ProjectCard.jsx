import { ArrowUpRight } from './Icons'
import ProjectArt from './ProjectArt'

export default function ProjectCard({ project }) {
  return (
    <article className="group flex flex-col">
      <ProjectArt visual={project.visual} />
      <div className="mt-4 flex items-start justify-between gap-4 border-t border-line pt-4">
        <div>
          <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-micro text-mist"><span>{project.number}</span><span className="h-px w-4 bg-mist/40" /><span>{project.type}</span></div>
          <h3 className="text-2xl font-medium tracking-[-0.055em] text-paper">{project.title}</h3>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-mist transition duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-ink"><ArrowUpRight size={16} strokeWidth={1.7} /></span>
      </div>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((item) => <span key={item} className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-mist">{item}</span>)}
      </div>
      <div className="mt-5 text-[10px] font-medium uppercase tracking-micro text-paper/45">{project.year} · Case study soon</div>
    </article>
  )
}
