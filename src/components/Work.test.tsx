import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { contact, projects } from '../content'
import { Work } from './Work'

describe('Work section before the first case study', () => {
  it('says that nothing is published yet', () => {
    render(<Work />)

    expect(projects).toHaveLength(0)
    expect(screen.getByText(/no case studies are published yet/i)).toBeInTheDocument()
  })

  it('offers the GitHub profile instead of project quick views', () => {
    render(<Work />)

    expect(screen.queryAllByRole('button', { name: /quick view/i })).toHaveLength(0)
    expect(screen.getByRole('link', { name: /follow the build on github/i })).toHaveAttribute(
      'href',
      contact.github,
    )
  })
})
