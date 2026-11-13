import { BriefcaseBusiness, Code2, Mail } from 'lucide-react'
import { contact } from '../content'

export function SideRail() {
  return (
    <aside className="side-rail">
      <a className="monogram" href="#top" aria-label="Back to the top">WM</a>
      <div className="rail-copy">
        <span className="rail-line" />
        <span>FULL-STACK<br />DEVELOPER</span>
      </div>
      <nav className="rail-socials" aria-label="Social links">
        <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 size={17} strokeWidth={1.8} /></a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness size={17} strokeWidth={1.8} /></a>
        <a href={`mailto:${contact.email}`} aria-label="Email"><Mail size={17} strokeWidth={1.8} /></a>
      </nav>
    </aside>
  )
}
