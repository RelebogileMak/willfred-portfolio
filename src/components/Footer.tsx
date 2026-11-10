import { ArrowUpRight } from 'lucide-react'

export function Footer() {
  return (
    <footer className="footer section-pad">
      <span>Willfred Makgato</span>
      <span>Built with care and a little curiosity.</span>
      <a href="#top" aria-label="Back to top">Back to top <ArrowUpRight size={15} /></a>
    </footer>
  )
}
