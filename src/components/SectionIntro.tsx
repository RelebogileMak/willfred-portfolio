type SectionIntroProps = {
  readonly eyebrow: string
  readonly index: string
}

export function SectionIntro({ eyebrow, index }: SectionIntroProps) {
  return (
    <div className="section-intro">
      <span className="eyebrow">{eyebrow}</span>
      <span className="section-index">{index}</span>
    </div>
  )
}
