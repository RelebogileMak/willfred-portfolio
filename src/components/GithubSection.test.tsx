import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GithubSection } from './GithubSection'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('GitHub contribution total', () => {
  it('shows the past-year contribution count without rendering a chart', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ total: { lastYear: 1234 } }),
    }))
    render(<GithubSection />)

    expect(await screen.findByText('1,234')).toBeInTheDocument()
    expect(screen.getByText('contributions in the past year')).toBeInTheDocument()
    expect(document.querySelector('img')).not.toBeInTheDocument()
  })

  it('links to GitHub when the contribution total cannot be loaded', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network error')))
    render(<GithubSection />)

    expect(await screen.findByText(/contribution total could not load/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /see the profile on github/i })).toHaveAttribute(
      'href',
      'https://github.com/RelebogileMak',
    )
  })
})
