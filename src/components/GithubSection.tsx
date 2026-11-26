import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { contact } from '../content'
import { SectionIntro } from './SectionIntro'

const CONTRIBUTION_LEVELS = [0, 1, 2, 3, 4] as const
const WEEKDAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', '']

type ContributionLevel = (typeof CONTRIBUTION_LEVELS)[number]

type ContributionDay = {
  date: string
  count: number
  level: ContributionLevel
}

type YearContributions = {
  total: number
  days: ContributionDay[]
}

function isContributionLevel(value: unknown): value is ContributionLevel {
  return typeof value === 'number' && CONTRIBUTION_LEVELS.includes(value as ContributionLevel)
}

function parseYearContributions(data: unknown, year: number): YearContributions {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Contribution service returned an invalid payload')
  }

  const yearKey = String(year)
  if (!('total' in data) || typeof data.total !== 'object' || data.total === null) {
    throw new Error('Contribution service returned an invalid total')
  }

  const total = (data.total as Record<string, unknown>)[yearKey]
  if (typeof total !== 'number' || !Number.isInteger(total) || total < 0) {
    throw new Error('Contribution service returned an invalid total')
  }

  if (!('contributions' in data) || !Array.isArray(data.contributions)) {
    throw new Error('Contribution service returned an invalid calendar')
  }

  const days: ContributionDay[] = []
  for (const entry of data.contributions) {
    if (typeof entry !== 'object' || entry === null || !('date' in entry) || typeof entry.date !== 'string') {
      throw new Error('Contribution service returned an invalid day')
    }
    if (!entry.date.startsWith(`${yearKey}-`)) continue
    if (!('count' in entry) || typeof entry.count !== 'number' || !Number.isInteger(entry.count) || entry.count < 0) {
      throw new Error('Contribution service returned an invalid day')
    }
    if (!('level' in entry) || !isContributionLevel(entry.level)) {
      throw new Error('Contribution service returned an invalid day')
    }
    days.push({ date: entry.date, count: entry.count, level: entry.level })
  }

  return { total, days }
}

function formatUtcDate(date: string, options: Intl.DateTimeFormatOptions) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  if (!match) return date
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, day)))
}

function dayLabel(day: ContributionDay) {
  const noun = day.count === 1 ? 'contribution' : 'contributions'
  return `${day.count} ${noun} on ${formatUtcDate(day.date, { month: 'short', day: 'numeric', year: 'numeric' })}`
}

function buildWeeks(days: ContributionDay[], year: number) {
  const byDate = new Map(days.map((day) => [day.date, day]))
  const yearStart = Date.UTC(year, 0, 1)
  const yearEnd = Date.UTC(year, 11, 31)
  const cursor = new Date(yearStart)
  cursor.setUTCDate(cursor.getUTCDate() - cursor.getUTCDay())

  const weeks: Array<Array<ContributionDay | null>> = []
  while (cursor.getTime() <= yearEnd) {
    const week: Array<ContributionDay | null> = []
    for (let index = 0; index < 7; index += 1) {
      const time = cursor.getTime()
      const date = cursor.toISOString().slice(0, 10)
      if (time < yearStart || time > yearEnd) {
        week.push(null)
      } else {
        week.push(byDate.get(date) ?? { date, count: 0, level: 0 })
      }
      cursor.setUTCDate(cursor.getUTCDate() + 1)
    }
    weeks.push(week)
  }

  return weeks
}

function monthLabels(weeks: Array<Array<ContributionDay | null>>) {
  const labels: string[] = []
  let previousLabel = -3

  weeks.forEach((week, index) => {
    const firstOfMonth = week.find((day) => day?.date.endsWith('-01'))
    if (!firstOfMonth || index - previousLabel < 2) {
      labels.push('')
      return
    }
    previousLabel = index
    labels.push(formatUtcDate(firstOfMonth.date, { month: 'short' }))
  })

  return labels
}

export function GithubSection() {
  const year = new Date().getFullYear()
  const [contributions, setContributions] = useState<YearContributions | null>(null)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadContributions() {
      try {
        const response = await fetch(`https://github-contributions-api.jogruber.de/v4/RelebogileMak?y=${year}`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`Contribution service returned ${response.status}`)

        setContributions(parseYearContributions(await response.json(), year))
      } catch {
        if (!controller.signal.aborted) setUnavailable(true)
      }
    }

    void loadContributions()
    return () => controller.abort()
  }, [year])

  const weeks = contributions ? buildWeeks(contributions.days, year) : []
  const months = monthLabels(weeks)

  let calendar: React.ReactNode
  if (contributions) {
    calendar = (
      <figure className="github-figure">
        <div className="github-calendar-scroll">
          <div className="github-calendar" aria-hidden="true">
            <div className="github-months">
              {months.map((label, index) => {
                const week = weeks[index]
                const key = week?.find((day) => day)?.date ?? `month-${index}`
                return <span key={key}>{label}</span>
              })}
            </div>
            <div className="github-dow">
              {WEEKDAY_LABELS.map((label, index) => <span key={label || `dow-${index}`}>{label}</span>)}
            </div>
            <div className="github-weeks">
              {weeks.map((week) => (
                <div className="github-week" key={week.find((day) => day)?.date ?? 'pad'}>
                  {week.map((day, index) => day ? (
                    <span key={day.date} className="github-day" data-level={day.level} title={dayLabel(day)} />
                  ) : (
                    <span key={`empty-${index}`} className="github-day github-day-outside" />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <figcaption className="github-panel-foot">
          <strong>{contributions.total.toLocaleString('en-US')}</strong>
          <span>contributions in {year}</span>
        </figcaption>
        <div className="github-legend" aria-hidden="true">
          <span>Less</span>
          {CONTRIBUTION_LEVELS.map((level) => <span key={level} className="github-day" data-level={level} />)}
          <span>More</span>
        </div>
      </figure>
    )
  } else if (unavailable) {
    calendar = (
      <p className="github-chart-fallback">
        This year's contributions could not load.{' '}
        <a href={contact.github} target="_blank" rel="noreferrer">See the profile on GitHub <ArrowUpRight size={12} /></a>
      </p>
    )
  } else {
    calendar = <p className="github-calendar-status">Loading {year} contributions…</p>
  }

  return (
    <section className="github section-pad section-rule" id="github" aria-labelledby="github-title">
      <SectionIntro eyebrow="04 / GITHUB" index={`Contributions in ${year}`} />
      <div className="github-layout">
        <h2 id="github-title">This year on<br /><span>GitHub.</span></h2>
        <div className="github-panel">
          <div className="github-panel-head">
            <span>RelebogileMak / {year}</span>
            <a href={contact.github} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={13} /></a>
          </div>
          <div aria-live="polite">
            {calendar}
          </div>
        </div>
      </div>
    </section>
  )
}
