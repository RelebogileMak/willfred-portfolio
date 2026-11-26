import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { contact } from '../content'
import { SectionIntro } from './SectionIntro'

export function GithubSection() {
  const [contributionCount, setContributionCount] = useState<number | null>(null)
  const [countUnavailable, setCountUnavailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadContributionCount() {
      try {
        const response = await fetch('https://github-contributions-api.jogruber.de/v4/RelebogileMak?y=last', {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`Contribution service returned ${response.status}`)

        const data: unknown = await response.json()
        if (
          typeof data !== 'object' ||
          data === null ||
          !('total' in data) ||
          typeof data.total !== 'object' ||
          data.total === null ||
          !('lastYear' in data.total) ||
          typeof data.total.lastYear !== 'number' ||
          !Number.isInteger(data.total.lastYear) ||
          data.total.lastYear < 0
        ) {
          throw new Error('Contribution service returned an invalid total')
        }

        setContributionCount(data.total.lastYear)
      } catch {
        if (!controller.signal.aborted) setCountUnavailable(true)
      }
    }

    void loadContributionCount()
    return () => controller.abort()
  }, [])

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
          <div className="github-contribution-total" aria-live="polite">
            {contributionCount !== null ? (
              <>
                <strong>{contributionCount.toLocaleString()}</strong>
                <span>contributions in the past year</span>
              </>
            ) : countUnavailable ? (
              <p className="github-chart-fallback">
                The contribution total could not load.{' '}
                <a href={contact.github} target="_blank" rel="noreferrer">See the profile on GitHub <ArrowUpRight size={12} /></a>
              </p>
            ) : (
              <span>Loading contribution total…</span>
            )}
          </div>
          <p className="github-panel-foot">Total contributions over the past year.</p>
        </div>
      </div>
    </section>
  )
}
