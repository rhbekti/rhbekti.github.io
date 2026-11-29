export interface WorkExperience {
  step: number
  title: string
  company: string
  period: string
}

export interface Project {
  title: string
  description: string
  technologies: string[]
}

export interface Education {
  logo: string
  institution: string
  program: string
  period: string
}

export interface NavLink {
  label: string
  href: string
}
