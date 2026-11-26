import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, describe, expect, it } from 'vitest'
import type { Project } from '../types'
import { ProjectDialog } from './ProjectDialog'

// jsdom ships <dialog> without an implementation, so provide the behaviour the
// component relies on (open state + the native close event).
beforeAll(() => {
  const proto = window.HTMLDialogElement?.prototype
  if (!proto) throw new Error('jsdom does not expose HTMLDialogElement')

  proto.showModal = function showModal(this: HTMLDialogElement) {
    this.open = true
  }

  proto.close = function close(this: HTMLDialogElement) {
    if (!this.open) return
    this.open = false
    this.dispatchEvent(new Event('close'))
  }
})

const project: Project = {
  number: '01',
  title: 'A case study',
  description: 'A short project summary.',
  tags: ['React'],
  tone: 'lime',
  preview: 'A closer look at the project.',
  details: ['A detail worth showing'],
}

describe('ProjectDialog', () => {
  it('opens for the selected project and closes from its close button', async () => {
    const user = userEvent.setup()
    render(<ProjectDialog project={project} onClose={() => {}} />)

    const dialog = document.querySelector('dialog')
    expect(dialog?.open).toBe(true)
    expect(screen.getByText(project.preview)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /close project preview/i }))

    expect(dialog?.open).toBe(false)
  })
})
