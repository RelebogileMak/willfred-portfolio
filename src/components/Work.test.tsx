import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, describe, expect, it } from 'vitest'
import { projects } from '../content'
import { Work } from './Work'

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

const [firstProject] = projects
if (!firstProject) throw new Error('content.ts must define at least one project')

function getDialog(): HTMLDialogElement {
  const dialog = document.querySelector('dialog')
  if (!dialog) throw new Error('expected a <dialog> element')
  return dialog
}

describe('Work quick view', () => {
  it('opens the dialog for the project it was asked for', async () => {
    const user = userEvent.setup()
    render(<Work />)

    expect(screen.queryByText(firstProject.preview)).not.toBeInTheDocument()

    await user.click(screen.getAllByRole('button', { name: /quick view/i })[0] as HTMLElement)

    expect(getDialog().open).toBe(true)
    expect(screen.getByText(firstProject.preview)).toBeInTheDocument()
    expect(within(getDialog()).getByRole('heading', { level: 2 })).toHaveTextContent(firstProject.title)
  })

  it('closes from the close button and clears the selection', async () => {
    const user = userEvent.setup()
    render(<Work />)

    await user.click(screen.getAllByRole('button', { name: /quick view/i })[0] as HTMLElement)
    await user.click(screen.getByRole('button', { name: /close project preview/i }))

    expect(getDialog().open).toBe(false)
    expect(screen.queryByText(firstProject.preview)).not.toBeInTheDocument()
  })

  it('closes when the backdrop is clicked', async () => {
    const user = userEvent.setup()
    render(<Work />)

    await user.click(screen.getAllByRole('button', { name: /quick view/i })[0] as HTMLElement)
    await user.click(getDialog())

    expect(getDialog().open).toBe(false)
  })

  it('locks background scroll only while open', async () => {
    const user = userEvent.setup()
    render(<Work />)

    expect(document.body).not.toHaveClass('dialog-open')

    await user.click(screen.getAllByRole('button', { name: /quick view/i })[0] as HTMLElement)
    expect(document.body).toHaveClass('dialog-open')

    await user.click(screen.getByRole('button', { name: /close project preview/i }))
    expect(document.body).not.toHaveClass('dialog-open')
  })
})
