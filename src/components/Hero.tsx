import { ArrowUpRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="hero section-pad" aria-labelledby="hero-title">
      <div className="hero-meta reveal-up">
        <span className="eyebrow">01 / INTRODUCTION</span>
        <span className="location">Based anywhere good work happens</span>
      </div>
      <figure className="hero-portrait reveal-up delay-1">
        <picture>
          <source
            type="image/webp"
            srcSet="/willfred-profile-400.webp 400w, /willfred-profile-800.webp 800w"
            sizes="(max-width: 760px) 25rem, 21rem"
          />
          <img
            src="/willfred-profile-800.jpg"
            srcSet="/willfred-profile-400.jpg 400w, /willfred-profile-800.jpg 800w"
            sizes="(max-width: 760px) 25rem, 21rem"
            width={800}
            height={1067}
            alt="Portrait of Willfred Makgato"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </figure>
      <div className="hero-content reveal-up delay-1">
        <p className="hero-kicker">Hello, I am</p>
        <h1 id="hero-title">Willfred<br /><em>Makgato</em><span className="accent-dot">.</span></h1>
        <p className="hero-summary">A full-stack developer building clear, useful products from the first interface to the final API.</p>
        <a className="text-link" href="#work">See selected work <ArrowUpRight size={18} /></a>
      </div>
      <div className="hero-mark" aria-hidden="true">WM</div>
      <div className="scroll-note"><span className="scroll-line" /> Scroll to explore</div>
    </section>
  )
}
