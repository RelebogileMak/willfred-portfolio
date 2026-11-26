import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../types'
import { contact, projects } from '../content'
import { SectionIntro } from './SectionIntro'
import { ProjectCard } from './ProjectCard'
import { ProjectDialog } from './ProjectDialog'

export function Work() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section className="work section-pad section-rule" id="work" aria-labelledby="work-title">
      <SectionIntro eyebrow="03 / SELECTED WORK" index="Built with intent" />
      <div className="section-heading-row">
        <h2 id="work-title">Projects in<br /><span>progress.</span></h2>
        <p className="section-note">The first case studies are being built now. Each one will show the problem, the process, and the result once the work is real.</p>
      </div>
      {projects.length > 0 ? (
        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} onQuickView={setSelectedProject} />
          ))}
        </div>
      ) : (
        <div className="project-empty">
          <span className="eyebrow">IN PROGRESS</span>
          <p>No case studies are published yet. I am building the first one now, and it will appear here when it is ready.</p>
          <a className="text-link" href={contact.github} target="_blank" rel="noreferrer">
            Follow the build on GitHub <ArrowUpRight size={18} />
          </a>
        </div>
      )}
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
