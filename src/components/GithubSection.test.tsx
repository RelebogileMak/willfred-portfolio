import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GithubSection } from './GithubSection'

afterEach(() => {
  vi.unstubAllGlobals()
})

const year = new Date().getFullYear()

describe('GitHub contributions for this year', () => {
  it('shows only the current calendar year', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        total: { [year]: 2, lastYear: 99 },
        contributions: [
          { date: `${year}-01-01`, count: 2, level: 2 },
          { date: `${year - 1}-12-31`, count: 8, level: 4 },
        ],
      }),
    })
    vi.stubGlobal('fetch', fetchMock)
    render(<GithubSection />)

    expect(await screen.findByText('2')).toBeInTheDocument()
    expect(screen.getByText(`contributions in ${year}`)).toBeInTheDocument()
    expect(screen.getByTitle(`2 contributions on Jan 1, ${year}`)).toHaveAttribute('data-level', '2')
    expect(screen.queryByText(/past year/i)).not.toBeInTheDocument()
    expect(screen.queryByText('99')).not.toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith(
      `https://github-contributions-api.jogruber.de/v4/RelebogileMak?y=${year}`,
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    )
  })

  it('links to GitHub when this year cannot be loaded', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network error')))
    render(<GithubSection />)

    expect(await screen.findByText(/this year's contributions could not load/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /see the profile on github/i })).toHaveAttribute(
      'href',
      'https://github.com/RelebogileMak',
    )
  })
})
