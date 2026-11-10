import { useState } from 'react'
import type { Project } from '../types'
import { projects } from '../content'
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
        <p className="section-note">A growing collection of full-stack experiments and products. Each project will become a case study with the problem, process, and result in view.</p>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} onQuickView={setSelectedProject} />
        ))}
      </div>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
