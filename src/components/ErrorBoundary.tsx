import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { contact } from '../content'

type ErrorBoundaryProps = {
  readonly children: ReactNode
}

type ErrorBoundaryState = {
  readonly hasError: boolean
}

/**
 * Last line of defence: renders a usable page instead of a blank screen when a
 * descendant throws. Error boundaries still require a class component in React 19.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled UI error:', error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="error-fallback" role="alert">
        <h1>Something went wrong.</h1>
        <p>
          This page failed to render. Reloading usually clears it. If it keeps happening, email me
          directly at <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
        <button type="button" onClick={() => window.location.reload()}>
          Reload the page
        </button>
      </div>
    )
  }
}
