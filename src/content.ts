import type { Project } from './types'

export const contact = {
  email: 'user99.wilfred@gmail.com',
  github: 'https://github.com/RelebogileMak',
  linkedin: 'https://www.linkedin.com/in/willfred-makgato-a0016a256',
}

// Flip to true once public/resume.pdf exists; both Resume links reappear.
export const hasResume = false

// No published case studies yet. Add entries here when the work is ready and the
// Work section switches from its empty state back to project cards.
export const projects: Project[] = []

export const navItems = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#github', label: 'GitHub' },
  { href: '#contact', label: 'Contact' },
]
