import { ArrowUpRight } from 'lucide-react'
import { SectionIntro } from './SectionIntro'

export function About() {
  return (
    <section className="about section-pad section-rule" id="about" aria-labelledby="about-title">
      <SectionIntro eyebrow="02 / ABOUT" index="A little context" />
      <div className="about-layout">
        <h2 id="about-title">I like the space<br />between <span>ideas</span><br />and working software.</h2>
        <div className="about-copy">
          <p>I am an open-minded full-stack developer interested in the whole shape of a product: the details people see, the systems they do not, and the decisions that connect the two.</p>
          <p>My toolkit spans modern frontend work, backend services, relational data, and containerized delivery. I am currently building new projects that show how I solve real problems, not just how many technologies I can list.</p>
          <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </section>
  )
}
