import { projects } from '../data/portfolio'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="work" className="px-4 py-24 sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <Reveal><SectionHeading number="01" eyebrow="Selected work" title="Useful work, made to move." detail="A selection of digital experiences shaped around clarity, pace, and the people using them." /></Reveal>
        <div className="mt-14 grid gap-14 lg:grid-cols-3 lg:gap-7">
          {projects.map((project, index) => <Reveal key={project.title} delay={index * 100}><ProjectCard project={project} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}
