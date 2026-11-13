import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { ExternalLink, X } from 'lucide-react'
import type { Project } from '../types'
import { WindowMockup } from './WindowMockup'

type ProjectDialogProps = {
  readonly project: Project | null
  readonly onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Keep the native <dialog> in sync with whether a project is selected.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  // showModal() makes the rest of the page inert but leaves background scroll alive.
  useEffect(() => {
    document.body.classList.toggle('dialog-open', project !== null)
    return () => document.body.classList.remove('dialog-open')
  }, [project])

  // Clicking the backdrop lands on the dialog element itself, never on its content.
  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      dialogRef.current?.close()
    }
  }

  return (
    <dialog
      className="project-dialog"
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClick={handleBackdropClick}
      onClose={onClose}
    >
      {project && (
        <div className="project-dialog-content">
          <div className={`project-dialog-visual ${project.tone}`}>
            <div className="project-dialog-topline">
              <span className="eyebrow">PROJECT {project.number} / QUICK VIEW</span>
              <button className="project-dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close project preview">
                <X size={19} />
              </button>
            </div>
            <WindowMockup className="project-dialog-window" />
          </div>
          <div className="project-dialog-info">
            <div className="project-dialog-heading">
              <div>
                <span className="eyebrow">IN PROGRESS</span>
                <h2 id="project-dialog-title">{project.title}</h2>
              </div>
              <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
            <p className="project-dialog-preview">{project.preview}</p>
            <div className="project-dialog-details">
              <span className="eyebrow">WHAT TO EXPECT</span>
              <ul>
                {project.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </div>
            {project.link && (
              <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                View live project <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
