import type { Project } from './types'

export const contact = {
  email: 'user99.wilfred@gmail.com',
  github: 'https://github.com/RelebogileMak',
  linkedin: 'https://www.linkedin.com/in/willfred-makgato-a0016a256',
}

// Flip to true once public/resume.pdf exists; both Resume links reappear.
export const hasResume = false

export const projects: Project[] = [
  {
    number: '01',
    title: 'A useful product, in progress',
    description: 'A full-stack project with a clear problem, considered interface, and a backend that earns its place.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    tone: 'lime',
    preview: 'A product concept focused on making a useful task feel clear from the first interaction through to the data behind it.',
    details: ['A focused, responsive interface', 'A Node.js API backed by PostgreSQL', 'A complete product flow, from input to result'],
  },
  {
    number: '02',
    title: 'A service that scales cleanly',
    description: 'A Java and Spring Boot build focused on dependable APIs, thoughtful data modeling, and maintainable structure.',
    tags: ['Java', 'Spring Boot', 'Docker'],
    tone: 'violet',
    preview: 'A backend-first case study exploring dependable service boundaries and a clean path from API design to delivery.',
    details: ['REST API design with Spring Boot', 'Thoughtful relational data modeling', 'A container-ready development setup'],
  },
  {
    number: '03',
    title: 'The next case study',
    description: 'This space is reserved for the project that best shows how I think, build, and improve through iteration.',
    tags: ['Case study', 'Coming soon'],
    tone: 'coral',
    preview: 'A space for the next project: a real problem, a considered approach, and the lessons learned along the way.',
    details: ['The problem and intended audience', 'Design and implementation decisions', 'What changed through testing and iteration'],
  },
]

export const navItems = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#github', label: 'GitHub' },
  { href: '#contact', label: 'Contact' },
]
