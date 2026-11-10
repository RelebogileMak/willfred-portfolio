import { useTheme } from './hooks/useTheme'
import { SideRail } from './components/SideRail'
import { Topbar } from './components/Topbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { GithubSection } from './components/GithubSection'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <SideRail />
      <Topbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <About />
        <Work />
        <GithubSection />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
