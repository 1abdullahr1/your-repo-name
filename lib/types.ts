export type ResumeTemplate = 'minimal' | 'classic' | 'modern' | 'compact'
export type PortfolioLayout = 'single' | 'two-column' | 'magazine'
export type FontFamily = 'geist' | 'serif' | 'mono'
export type FontScale = 'compact' | 'normal' | 'spacious'
export type ColorTheme = 'default' | 'warm' | 'cool' | 'dark'

export interface PersonalInfo {
  name: string
  title: string
  email: string
  phone: string
  city: string
  website: string
  linkedin: string
  summary: string
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startYear: string
  endYear: string
  gpa: string
  notes: string
}

export interface Experience {
  id: string
  company: string
  role: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export interface Project {
  id: string
  name: string
  description: string
  tech: string
  url: string
  year: string
}

export interface SkillGroup {
  id: string
  category: string
  skills: string
}

export interface ResumeSettings {
  template: ResumeTemplate
  fontFamily: FontFamily
  fontScale: FontScale
  colorTheme: ColorTheme
  sectionOrder: string[]
}

export interface Resume {
  id: string
  title: string
  createdAt: string
  updatedAt: string
  personal: PersonalInfo
  education: Education[]
  experience: Experience[]
  projects: Project[]
  skills: SkillGroup[]
  settings: ResumeSettings
}

export interface PortfolioProject {
  id: string
  name: string
  description: string
  tech: string
  url: string
  github: string
  year: string
  featured: boolean
}

export interface Portfolio {
  id: string
  slug: string
  title: string
  createdAt: string
  updatedAt: string
  bio: string
  headline: string
  email: string
  phone: string
  location: string
  website: string
  linkedin: string
  github: string
  skills: string
  projects: PortfolioProject[]
  layout: PortfolioLayout
  fontFamily: FontFamily
  fontScale: FontScale
  colorTheme: ColorTheme
}
