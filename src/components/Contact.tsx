import { ArrowUpRight, BriefcaseBusiness, Code2 } from 'lucide-react'
import { contact, hasResume } from '../content'
import { SectionIntro } from './SectionIntro'

export function Contact() {
  return (
    <section className="contact section-pad section-rule" id="contact" aria-labelledby="contact-title">
      <SectionIntro eyebrow="05 / CONTACT" index="Open to what is next" />
      <div className="contact-layout">
        <h2 id="contact-title">Have a good<br /><span>project?</span><br />Let&apos;s talk.</h2>
        <div className="contact-side">
          <p>Whether you have a role, an idea, or a thoughtful question, I would be glad to hear from you.</p>
          <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email} <ArrowUpRight size={22} /></a>
          <div className="contact-links">
            <a href={contact.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} /> LinkedIn</a>
            <a href={contact.github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a>
            {hasResume && <a href="/resume.pdf"><ArrowUpRight size={16} /> Resume</a>}
          </div>
        </div>
      </div>
    </section>
  )
}
