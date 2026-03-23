'use client'
import { useEffect, useState, useCallback, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Portfolio, PortfolioProject, PortfolioLayout, ColorTheme, FontFamily, FontScale } from '@/lib/types'
import { getPortfolio, savePortfolio } from '@/lib/storage'
import { publishPortfolio } from '@/lib/sync'
import PortfolioPreview from '@/components/portfolio/PortfolioPreview'

const CITIES = ['Lahore', 'Karachi', 'Islamabad', 'Peshawar', 'Quetta', 'Multan', 'Other']
function genId() { return Math.random().toString(36).slice(2) }

type PortfolioSection = 'bio' | 'projects' | 'skills' | 'contact' | 'settings'
type SaveStatus = 'saved' | 'saving' | 'publishing' | 'published' | 'error'

export default function PortfolioBuilder() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [section, setSection] = useState<PortfolioSection>('bio')
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved')
  const [expandedProject, setExpandedProject] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const p = getPortfolio(id)
    if (!p) { router.replace('/dashboard'); return }
    setPortfolio(p)
    document.documentElement.setAttribute('data-theme', p.colorTheme)
  }, [id, router])

  const handleUpdate = useCallback((updated: Portfolio) => {
    setPortfolio(updated)
    if (saveTimer.current) clearTimeout(saveTimer.current)
    setSaveStatus('saving')
    saveTimer.current = setTimeout(async () => {
      // 1. Save locally
      savePortfolio(updated)
      // 2. Publish to Supabase so shareable link works globally
      setSaveStatus('publishing')
      const { error } = await publishPortfolio(updated)
      setSaveStatus(error ? 'error' : 'published')
      setTimeout(() => setSaveStatus('saved'), 2000)
    }, 800)
  }, [])

  function handleCopy() {
    const url = `${window.location.origin}/p/${portfolio?.slug}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const statusLabel: Record<SaveStatus, string> = {
    saved: 'saved',
    saving: 'saving...',
    publishing: 'publishing...',
    published: 'published',
    error: 'save error',
  }

  if (!portfolio) return <div style={{ background: 'var(--bg)', minHeight: '100vh' }} />

  const NAV: { key: PortfolioSection; label: string }[] = [
    { key: 'bio', label: 'Bio' },
    { key: 'projects', label: 'Projects' },
    { key: 'skills', label: 'Skills' },
    { key: 'contact', label: 'Contact' },
    { key: 'settings', label: 'Appearance' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg)', overflow: 'hidden' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', height: 52, borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button onClick={() => router.push('/dashboard')} style={{ background: 'none', border: 'none', fontSize: 13, color: 'var(--muted)', cursor: 'pointer', fontFamily: 'var(--font-mono)' }}>dashboard</button>
          <span style={{ color: 'var(--border)' }}>/</span>
          <input
            value={portfolio.title}
            onChange={e => handleUpdate({ ...portfolio, title: e.target.value })}
            style={{ border: 'none', background: 'none', fontSize: 14, fontWeight: 500, padding: 0, width: 200 }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: saveStatus === 'error' ? '#dc2626' : saveStatus === 'published' ? '#16a34a' : 'var(--muted)' }}>
            {statusLabel[saveStatus]}
          </span>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', background: 'var(--surface)', padding: '4px 10px', border: '1px solid var(--border)' }}>
            /p/{portfolio.slug}
          </div>
          <button onClick={handleCopy} style={{ background: 'none', border: '1px solid var(--border)', padding: '5px 12px', fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font-mono)' }}>
            {copied ? 'Copied!' : 'Copy Link'}
          </button>
          <button onClick={() => router.push(`/p/${portfolio.slug}`)} style={{ background: 'var(--fg)', color: 'var(--bg)', border: 'none', padding: '6px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
            View Live
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <div style={{ width: 160, borderRight: '1px solid var(--border)', padding: '28px 0', flexShrink: 0 }}>
          {NAV.map(n => (
            <button key={n.key} onClick={() => setSection(n.key)} style={{
              display: 'block', width: '100%', textAlign: 'left',
              background: section === n.key ? 'var(--hover)' : 'none',
              border: 'none', borderLeft: section === n.key ? '2px solid var(--fg)' : '2px solid transparent',
              padding: '9px 20px', fontSize: 13, fontWeight: section === n.key ? 600 : 400,
              color: section === n.key ? 'var(--fg)' : 'var(--muted)', cursor: 'pointer', transition: 'all 100ms ease',
            }}>
              {n.label}
            </button>
          ))}
        </div>

        {/* Editor */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '32px 36px', maxWidth: 520 }}>
          {section === 'bio' && <BioEditor p={portfolio} onChange={handleUpdate} />}
          {section === 'projects' && <ProjectsEditor p={portfolio} onChange={handleUpdate} expanded={expandedProject} setExpanded={setExpandedProject} />}
          {section === 'skills' && <SkillsEditor p={portfolio} onChange={handleUpdate} />}
          {section === 'contact' && <ContactEditor p={portfolio} onChange={handleUpdate} />}
          {section === 'settings' && <AppearanceEditor p={portfolio} onChange={handleUpdate} />}
        </div>

        {/* Preview */}
        <div style={{ flex: 1, background: 'var(--surface)', overflowY: 'auto', borderLeft: '1px solid var(--border)' }}>
          <div style={{ padding: '20px', minHeight: '100%' }}>
            <div style={{ background: '#fff', boxShadow: '0 1px 8px rgba(0,0,0,0.06)', minHeight: 700 }}>
              <PortfolioPreview portfolio={portfolio} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Section editors ─────────────────────────────────────────────

function BioEditor({ p, onChange }: { p: Portfolio; onChange: (p: Portfolio) => void }) {
  return (
    <div>
      <h2 style={sectionTitle}>Bio</h2>
      <Field label="Headline">
        <input value={p.headline} onChange={e => onChange({ ...p, headline: e.target.value })} placeholder="Full-Stack Developer — Lahore, Pakistan" style={inp} />
      </Field>
      <Field label="Bio / About">
        <textarea value={p.bio} onChange={e => onChange({ ...p, bio: e.target.value })} rows={5} placeholder="I build fast, accessible web products..." style={{ ...inp, resize: 'vertical', lineHeight: 1.7 }} />
      </Field>
    </div>
  )
}

function ContactEditor({ p, onChange }: { p: Portfolio; onChange: (p: Portfolio) => void }) {
  return (
    <div>
      <h2 style={sectionTitle}>Contact</h2>
      <Field label="Email"><input value={p.email} onChange={e => onChange({ ...p, email: e.target.value })} placeholder="you@example.com" style={inp} /></Field>
      <Field label="Phone"><input value={p.phone} onChange={e => onChange({ ...p, phone: e.target.value })} placeholder="+92 300 0000000" style={inp} /></Field>
      <Field label="Location">
        <select value={p.location} onChange={e => onChange({ ...p, location: e.target.value })} style={{ ...inp, appearance: 'none' as const }}>
          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          <option value={p.location}>{p.location}</option>
        </select>
      </Field>
      <Field label="Website"><input value={p.website} onChange={e => onChange({ ...p, website: e.target.value })} placeholder="yoursite.com" style={inp} /></Field>
      <Field label="LinkedIn"><input value={p.linkedin} onChange={e => onChange({ ...p, linkedin: e.target.value })} placeholder="linkedin.com/in/yourname" style={inp} /></Field>
      <Field label="GitHub"><input value={p.github} onChange={e => onChange({ ...p, github: e.target.value })} placeholder="github.com/yourname" style={inp} /></Field>
      <Field label="Portfolio Slug">
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)' }}>
          <span style={{ padding: '8px 10px', fontSize: 13, color: 'var(--muted)', borderRight: '1px solid var(--border)', fontFamily: 'var(--font-mono)', background: 'var(--surface)', whiteSpace: 'nowrap' }}>/p/</span>
          <input
            value={p.slug}
            onChange={e => onChange({ ...p, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
            style={{ ...inp, border: 'none', flex: 1 }}
          />
        </div>
      </Field>
    </div>
  )
}

function SkillsEditor({ p, onChange }: { p: Portfolio; onChange: (p: Portfolio) => void }) {
  return (
    <div>
      <h2 style={sectionTitle}>Skills</h2>
      <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 18, lineHeight: 1.6 }}>Enter skills as comma-separated text. They'll display as plain text in your portfolio.</p>
      <Field label="Skills">
        <textarea value={p.skills} onChange={e => onChange({ ...p, skills: e.target.value })} rows={4} placeholder="React, Next.js, Node.js, TypeScript..." style={{ ...inp, resize: 'vertical', lineHeight: 1.7 }} />
      </Field>
    </div>
  )
}

function ProjectsEditor({ p, onChange, expanded, setExpanded }: { p: Portfolio; onChange: (p: Portfolio) => void; expanded: string | null; setExpanded: (id: string | null) => void }) {
  function add() {
    const newP: PortfolioProject = { id: genId(), name: '', description: '', tech: '', url: '', github: '', year: '', featured: false }
    onChange({ ...p, projects: [...p.projects, newP] })
    setExpanded(newP.id)
  }
  function update(id: string, key: keyof PortfolioProject, val: unknown) {
    onChange({ ...p, projects: p.projects.map(proj => proj.id === id ? { ...proj, [key]: val } : proj) })
  }
  function remove(id: string) {
    onChange({ ...p, projects: p.projects.filter(proj => proj.id !== id) })
    if (expanded === id) setExpanded(null)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ ...sectionTitle, margin: 0 }}>Projects</h2>
        <button onClick={add} style={addBtn}>Add Project</button>
      </div>
      {p.projects.length === 0 && <p style={{ fontSize: 13, color: 'var(--muted)', fontStyle: 'italic' }}>No projects yet.</p>}
      {p.projects.map((proj, i) => (
        <div key={proj.id} style={{ borderBottom: '1px solid var(--border)', marginBottom: 2 }}>
          {/* Row header */}
          <div
            onClick={() => setExpanded(expanded === proj.id ? null : proj.id)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', cursor: 'pointer', transition: 'opacity 100ms' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)', minWidth: 20 }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontSize: 14, fontWeight: proj.name ? 500 : 400, color: proj.name ? 'var(--fg)' : 'var(--muted)' }}>
                {proj.name || 'Untitled project'}
              </span>
              {proj.featured && <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--accent)', letterSpacing: '0.05em' }}>featured</span>}
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              {proj.year && <span style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>{proj.year}</span>}
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>{expanded === proj.id ? '↑' : '↓'}</span>
            </div>
          </div>
          {/* Expanded form */}
          {expanded === proj.id && (
            <div style={{ paddingBottom: 20 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: 12 }}>
                <Field label="Name"><input value={proj.name} onChange={e => update(proj.id, 'name', e.target.value)} placeholder="Project name" style={inp} /></Field>
                <Field label="Year"><input value={proj.year} onChange={e => update(proj.id, 'year', e.target.value)} placeholder="2024" style={inp} /></Field>
              </div>
              <Field label="Description">
                <textarea value={proj.description} onChange={e => update(proj.id, 'description', e.target.value)} rows={3} placeholder="What did you build and why?" style={{ ...inp, resize: 'vertical', lineHeight: 1.7 }} />
              </Field>
              <Field label="Tech Stack"><input value={proj.tech} onChange={e => update(proj.id, 'tech', e.target.value)} placeholder="React, Node.js, PostgreSQL" style={inp} /></Field>
              <Field label="Live URL"><input value={proj.url} onChange={e => update(proj.id, 'url', e.target.value)} placeholder="https://yourproject.com" style={inp} /></Field>
              <Field label="GitHub"><input value={proj.github} onChange={e => update(proj.id, 'github', e.target.value)} placeholder="github.com/you/repo" style={inp} /></Field>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 12, color: 'var(--muted)' }}>
                  <input type="checkbox" checked={proj.featured} onChange={e => update(proj.id, 'featured', e.target.checked)} />
                  Mark as featured
                </label>
                <button onClick={() => remove(proj.id)} style={{ background: 'none', border: 'none', fontSize: 12, color: '#dc2626', cursor: 'pointer' }}>Remove</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function AppearanceEditor({ p, onChange }: { p: Portfolio; onChange: (p: Portfolio) => void }) {
  function setTheme(t: ColorTheme) {
    onChange({ ...p, colorTheme: t })
    document.documentElement.setAttribute('data-theme', t)
  }

  return (
    <div>
      <h2 style={sectionTitle}>Appearance</h2>
      <Section label="Layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {([['single', 'Single Column'], ['two-column', 'Two Column'], ['magazine', 'Magazine']] as [PortfolioLayout, string][]).map(([val, label]) => (
            <RadioBtn key={val} active={p.layout === val} onClick={() => onChange({ ...p, layout: val })}>{label}</RadioBtn>
          ))}
        </div>
      </Section>
      <Section label="Color Theme">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {(['default', 'warm', 'cool', 'dark'] as ColorTheme[]).map(t => (
            <RadioBtn key={t} active={p.colorTheme === t} onClick={() => setTheme(t)}>{t.charAt(0).toUpperCase() + t.slice(1)}</RadioBtn>
          ))}
        </div>
      </Section>
      <Section label="Font Family">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {([['geist', 'Geist Sans'], ['serif', 'Lora Serif'], ['mono', 'Geist Mono']] as [FontFamily, string][]).map(([val, label]) => (
            <RadioBtn key={val} active={p.fontFamily === val} onClick={() => onChange({ ...p, fontFamily: val })}>{label}</RadioBtn>
          ))}
        </div>
      </Section>
      <Section label="Font Scale">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {(['compact', 'normal', 'spacious'] as FontScale[]).map(t => (
            <RadioBtn key={t} active={p.fontScale === t} onClick={() => onChange({ ...p, fontScale: t })}>{t.charAt(0).toUpperCase() + t.slice(1)}</RadioBtn>
          ))}
        </div>
      </Section>
    </div>
  )
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>{label}</div>
      {children}
    </div>
  )
}

function RadioBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} style={{
      background: active ? 'var(--fg)' : 'none', color: active ? 'var(--bg)' : 'var(--fg)',
      border: '1px solid var(--border)', padding: '7px 12px', fontSize: 13, textAlign: 'left',
      cursor: 'pointer', transition: 'all 100ms ease', fontWeight: active ? 500 : 400,
    }}>{children}</button>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</label>
      {children}
    </div>
  )
}

const sectionTitle: React.CSSProperties = { fontSize: 16, fontWeight: 600, marginBottom: 24, letterSpacing: '-0.02em' }
const inp: React.CSSProperties = { width: '100%', padding: '8px 10px', fontSize: 13, borderRadius: 0 }
const addBtn: React.CSSProperties = { background: 'none', border: '1px solid var(--border)', padding: '5px 12px', fontSize: 12, cursor: 'pointer' }
