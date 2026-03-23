import { Resume, Portfolio } from './types'

const RESUMES_KEY = 'rpb_resumes'
const PORTFOLIOS_KEY = 'rpb_portfolios'

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function generateSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Math.random().toString(36).slice(2, 6)
}

// ── Resumes ──────────────────────────────────────────────
export function getResumes(): Resume[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(RESUMES_KEY) || '[]')
  } catch { return [] }
}

export function getResume(id: string): Resume | null {
  return getResumes().find(r => r.id === id) ?? null
}

export function saveResume(resume: Resume): void {
  const all = getResumes()
  const idx = all.findIndex(r => r.id === resume.id)
  resume.updatedAt = new Date().toISOString()
  if (idx >= 0) all[idx] = resume
  else all.unshift(resume)
  localStorage.setItem(RESUMES_KEY, JSON.stringify(all))
}

export function deleteResume(id: string): void {
  const all = getResumes().filter(r => r.id !== id)
  localStorage.setItem(RESUMES_KEY, JSON.stringify(all))
}

export function createResume(): Resume {
  const id = generateId()
  const resume: Resume = {
    id,
    title: 'Untitled Resume',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    personal: {
      name: 'Bilal Ahmed Khan',
      title: 'Full-Stack Developer',
      email: 'bilal.ahmed@gmail.com',
      phone: '+92 300 1234567',
      city: 'Lahore',
      website: '',
      linkedin: 'linkedin.com/in/bilal-ahmed',
      summary: 'Experienced full-stack developer with 4+ years building scalable web applications. Proficient in React, Node.js, and cloud infrastructure. Passionate about clean code and user-centric design.',
    },
    education: [
      {
        id: generateId(),
        institution: 'University of Engineering and Technology, Lahore',
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        startYear: '2017',
        endYear: '2021',
        gpa: '3.7',
        notes: 'Dean\'s List, Final Year Project: AI-powered inventory management system',
      }
    ],
    experience: [
      {
        id: generateId(),
        company: 'Systems Limited',
        role: 'Senior Software Engineer',
        startDate: 'Jan 2022',
        endDate: '',
        current: true,
        description: 'Lead development of enterprise SaaS platform serving 50k+ users. Built microservices architecture using Node.js and Docker. Reduced page load times by 40% through performance optimizations.',
      },
      {
        id: generateId(),
        company: 'Arbisoft',
        role: 'Software Engineer',
        startDate: 'Jul 2021',
        endDate: 'Dec 2021',
        current: false,
        description: 'Developed React-based dashboards for US-based EdTech clients. Integrated REST APIs and implemented real-time features using WebSockets.',
      }
    ],
    projects: [
      {
        id: generateId(),
        name: 'PakFinance Tracker',
        description: 'Personal finance tracking app with PKR support, tax calculations, and bank reconciliation. Used by 2,000+ users.',
        tech: 'Next.js, PostgreSQL, Prisma, Stripe',
        url: 'github.com/bilal/pakfinance',
        year: '2023',
      }
    ],
    skills: [
      { id: generateId(), category: 'Frontend', skills: 'React, Next.js, TypeScript, Tailwind CSS, Vue.js' },
      { id: generateId(), category: 'Backend', skills: 'Node.js, Express, Python, Django, PostgreSQL, MongoDB' },
      { id: generateId(), category: 'DevOps', skills: 'Docker, AWS, GitHub Actions, Nginx, Linux' },
    ],
    settings: {
      template: 'minimal',
      fontFamily: 'geist',
      fontScale: 'normal',
      colorTheme: 'default',
      sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects'],
    }
  }
  saveResume(resume)
  return resume
}

// ── Portfolios ───────────────────────────────────────────
export function getPortfolios(): Portfolio[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(PORTFOLIOS_KEY) || '[]')
  } catch { return [] }
}

export function getPortfolio(id: string): Portfolio | null {
  return getPortfolios().find(p => p.id === id) ?? null
}

export function getPortfolioBySlug(slug: string): Portfolio | null {
  return getPortfolios().find(p => p.slug === slug) ?? null
}

export function savePortfolio(portfolio: Portfolio): void {
  const all = getPortfolios()
  const idx = all.findIndex(p => p.id === portfolio.id)
  portfolio.updatedAt = new Date().toISOString()
  if (idx >= 0) all[idx] = portfolio
  else all.unshift(portfolio)
  localStorage.setItem(PORTFOLIOS_KEY, JSON.stringify(all))
}

export function deletePortfolio(id: string): void {
  const all = getPortfolios().filter(p => p.id !== id)
  localStorage.setItem(PORTFOLIOS_KEY, JSON.stringify(all))
}

export function createPortfolio(): Portfolio {
  const id = generateId()
  const portfolio: Portfolio = {
    id,
    slug: generateSlug('bilal-ahmed'),
    title: 'My Portfolio',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    bio: 'Full-stack developer based in Lahore, Pakistan. I build fast, accessible web products for startups and enterprises.',
    headline: 'Full-Stack Developer — Lahore, Pakistan',
    email: 'bilal.ahmed@gmail.com',
    phone: '+92 300 1234567',
    location: 'Lahore, Pakistan',
    website: '',
    linkedin: 'linkedin.com/in/bilal-ahmed',
    github: 'github.com/bilal-ahmed',
    skills: 'React, Next.js, Node.js, TypeScript, PostgreSQL, Docker, AWS',
    projects: [
      {
        id: generateId(),
        name: 'PakFinance Tracker',
        description: 'Personal finance app with PKR support and tax calculations.',
        tech: 'Next.js, PostgreSQL, Stripe',
        url: '',
        github: 'github.com/bilal/pakfinance',
        year: '2023',
        featured: true,
      }
    ],
    layout: 'single',
    fontFamily: 'geist',
    fontScale: 'normal',
    colorTheme: 'default',
  }
  savePortfolio(portfolio)
  return portfolio
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })
}
