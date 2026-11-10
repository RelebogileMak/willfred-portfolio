type WindowMockupProps = {
  readonly className: string
}

/** Decorative browser-window illustration shared by project cards and the quick-view dialog. */
export function WindowMockup({ className }: WindowMockupProps) {
  return (
    <div className={className} aria-hidden="true">
      <span className="window-bar"><i /><i /><i /></span>
      <span className="visual-line wide" /><span className="visual-line medium" /><span className="visual-line short" />
      <span className="visual-block" />
    </div>
  )
}
