import { Eye } from 'lucide-react'
import type { Project } from '../types'
import { WindowMockup } from './WindowMockup'

type ProjectCardProps = Readonly<{
  project: Project
  onQuickView: (project: Project) => void
}>

export function ProjectCard({ project, onQuickView }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className={`project-visual ${project.tone}`}>
        <span className="project-number">{project.number}</span>
        <WindowMockup className="visual-window" />
      </div>
      <div className="project-info">
        <div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
        <div className="project-footer">
          <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <button className="project-preview-button" type="button" onClick={() => onQuickView(project)} aria-label={`Quick view: ${project.title}`}>
            <Eye size={16} />
            <span>Quick view</span>
          </button>
        </div>
      </div>
    </article>
  )
}
