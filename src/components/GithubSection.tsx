import { ArrowUpRight } from 'lucide-react'
import { contact } from '../content'
import { SectionIntro } from './SectionIntro'

export function GithubSection() {
  return (
    <section className="github section-pad section-rule" id="github" aria-labelledby="github-title">
      <SectionIntro eyebrow="04 / GITHUB" index="A year of work, at a glance" />
      <div className="github-layout">
        <div>
          <h2 id="github-title">My GitHub<br /><span>contributions.</span></h2>
          <p className="section-note">A snapshot of my recent activity, projects, and steady progress on GitHub.</p>
          <a className="text-link" href={contact.github} target="_blank" rel="noreferrer">Visit my profile <ArrowUpRight size={18} /></a>
        </div>
        <div className="github-panel">
          <div className="github-panel-head"><span>RelebogileMak / contributions</span><a href={contact.github} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={13} /></a></div>
          <div className="github-chart-scroll">
            <img
              className="github-chart"
              src="https://ghchart.rshah.org/RelebogileMak"
              alt="GitHub contribution chart for RelebogileMak over the past year"
              width="663"
              height="104"
              loading="lazy"
            />
          </div>
          <p className="github-panel-foot">Contribution activity updates from GitHub.</p>
        </div>
      </div>
    </section>
  )
}
