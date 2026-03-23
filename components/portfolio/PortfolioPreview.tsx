'use client'
import { Portfolio } from '@/lib/types'

interface Props { portfolio: Portfolio }

export default function PortfolioPreview({ portfolio }: Props) {
  const fontMap: Record<string, string> = {
    geist: "'Geist', system-ui, sans-serif",
    serif: "'Lora', Georgia, serif",
    mono: "'Geist Mono', monospace",
  }
  const scaleMap: Record<string, number> = { compact: 13, normal: 15, spacious: 16 }
  const baseFont = fontMap[portfolio.fontFamily] || fontMap.geist
  const basePx = scaleMap[portfolio.fontScale] || 15

  if (portfolio.layout === 'two-column') return <TwoColumnLayout p={portfolio} baseFont={baseFont} basePx={basePx} />
  if (portfolio.layout === 'magazine') return <MagazineLayout p={portfolio} baseFont={baseFont} basePx={basePx} />
  return <SingleColumnLayout p={portfolio} baseFont={baseFont} basePx={basePx} />
}

// ─────────────────────────────────────────────────────────────────
// SINGLE COLUMN
// ─────────────────────────────────────────────────────────────────
function SingleColumnLayout({ p, baseFont, basePx }: { p: Portfolio; baseFont: string; basePx: number }) {
  const featured = p.projects.filter(proj => proj.featured)
  const rest = p.projects.filter(proj => !proj.featured)

  return (
    <div style={{ fontFamily: baseFont, fontSize: basePx, lineHeight: 1.7, color: '#111', background: '#fff', padding: '60px 56px', maxWidth: 700, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 52 }}>
        <h1 style={{ fontSize: basePx * 2.6, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 12 }}>{p.bio.split('.')[0] ? p.headline || p.title : p.title}</h1>
        <p style={{ fontSize: basePx, color: '#444', lineHeight: 1.8, maxWidth: 560, marginBottom: 20 }}>{p.bio}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 20px', fontSize: basePx * 0.85, color: '#666', fontFamily: 'monospace' }}>
          {p.email && <span>{p.email}</span>}
          {p.location && <span>{p.location}</span>}
          {p.website && <span>{p.website}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
          {p.github && <span>{p.github}</span>}
        </div>
      </div>

      {/* Featured projects */}
      {featured.length > 0 && (
        <div style={{ marginBottom: 44 }}>
          <SectionHead>Featured</SectionHead>
          {featured.map(proj => <ProjectRow key={proj.id} proj={proj} basePx={basePx} />)}
        </div>
      )}

      {/* All projects */}
      {rest.length > 0 && (
        <div style={{ marginBottom: 44 }}>
          <SectionHead>Projects</SectionHead>
          {rest.map(proj => <ProjectRow key={proj.id} proj={proj} basePx={basePx} />)}
        </div>
      )}

      {/* Skills */}
      {p.skills && (
        <div style={{ marginBottom: 44 }}>
          <SectionHead>Skills</SectionHead>
          <p style={{ fontSize: basePx * 0.92, color: '#444', lineHeight: 1.9 }}>{p.skills}</p>
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// TWO COLUMN
// ─────────────────────────────────────────────────────────────────
function TwoColumnLayout({ p, baseFont, basePx }: { p: Portfolio; baseFont: string; basePx: number }) {
  return (
    <div style={{ fontFamily: baseFont, fontSize: basePx, lineHeight: 1.7, color: '#111', background: '#fff', display: 'flex', minHeight: 700 }}>
      {/* Left sidebar */}
      <div style={{ width: 240, borderRight: '1px solid #e5e7eb', padding: '48px 28px', flexShrink: 0 }}>
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontSize: basePx * 1.5, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.2, marginBottom: 8 }}>
            {p.headline || p.title}
          </h1>
          <p style={{ fontSize: basePx * 0.88, color: '#555', lineHeight: 1.7 }}>{p.bio}</p>
        </div>
        <SideSection title="Contact">
          <ContactLine label="Email" val={p.email} />
          <ContactLine label="Phone" val={p.phone} />
          <ContactLine label="Location" val={p.location} />
          <ContactLine label="Web" val={p.website} />
          <ContactLine label="GitHub" val={p.github} />
          <ContactLine label="LinkedIn" val={p.linkedin} />
        </SideSection>
        {p.skills && (
          <SideSection title="Skills">
            <p style={{ fontSize: basePx * 0.85, color: '#555', lineHeight: 1.8 }}>{p.skills}</p>
          </SideSection>
        )}
      </div>
      {/* Main */}
      <div style={{ flex: 1, padding: '48px 36px' }}>
        {p.projects.length > 0 && (
          <div>
            <SectionHead>Projects</SectionHead>
            {p.projects.map(proj => <ProjectRow key={proj.id} proj={proj} basePx={basePx} />)}
          </div>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// MAGAZINE
// ─────────────────────────────────────────────────────────────────
function MagazineLayout({ p, baseFont, basePx }: { p: Portfolio; baseFont: string; basePx: number }) {
  const featured = p.projects.filter(proj => proj.featured)
  const rest = p.projects.filter(proj => !proj.featured)

  return (
    <div style={{ fontFamily: baseFont, fontSize: basePx, lineHeight: 1.7, color: '#111', background: '#fff' }}>
      {/* Hero */}
      <div style={{ borderBottom: '1px solid #111', padding: '48px 52px 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ maxWidth: 460 }}>
            <div style={{ fontSize: basePx * 0.82, fontFamily: 'monospace', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>Portfolio</div>
            <h1 style={{ fontSize: basePx * 3, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1, marginBottom: 16 }}>{p.headline || p.title}</h1>
            <p style={{ color: '#444', lineHeight: 1.75 }}>{p.bio}</p>
          </div>
          <div style={{ textAlign: 'right', fontSize: basePx * 0.82, color: '#666', fontFamily: 'monospace', lineHeight: 2 }}>
            {p.email && <div>{p.email}</div>}
            {p.location && <div>{p.location}</div>}
            {p.github && <div>{p.github}</div>}
          </div>
        </div>
      </div>

      <div style={{ padding: '40px 52px' }}>
        {/* Featured — large */}
        {featured.length > 0 && (
          <div style={{ marginBottom: 48 }}>
            <SectionHead>Selected Work</SectionHead>
            <div style={{ display: 'grid', gridTemplateColumns: featured.length > 1 ? '1fr 1fr' : '1fr', gap: 24 }}>
              {featured.map(proj => (
                <div key={proj.id} style={{ padding: '24px 0', borderTop: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: basePx * 1.1 }}>{proj.name}</span>
                    {proj.year && <span style={{ fontSize: basePx * 0.82, color: '#888', fontFamily: 'monospace' }}>{proj.year}</span>}
                  </div>
                  <p style={{ fontSize: basePx * 0.92, color: '#444', lineHeight: 1.7, marginBottom: 8 }}>{proj.description}</p>
                  {proj.tech && <div style={{ fontSize: basePx * 0.82, color: '#888', fontFamily: 'monospace' }}>{proj.tech}</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rest — compact list */}
        {rest.length > 0 && (
          <div style={{ marginBottom: 44 }}>
            <SectionHead>More Projects</SectionHead>
            {rest.map(proj => <ProjectRow key={proj.id} proj={proj} basePx={basePx} />)}
          </div>
        )}

        {/* Skills */}
        {p.skills && (
          <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 32 }}>
            <SectionHead>Skills</SectionHead>
            <p style={{ fontSize: basePx * 0.92, color: '#444', maxWidth: 560, lineHeight: 2 }}>{p.skills}</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// Shared sub-components
// ─────────────────────────────────────────────────────────────────
function ProjectRow({ proj, basePx }: { proj: Portfolio['projects'][0]; basePx: number }) {
  return (
    <div style={{ paddingTop: 16, paddingBottom: 16, borderBottom: '1px solid #f0f0f0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
        <span style={{ fontWeight: 600 }}>{proj.name}</span>
        <span style={{ fontSize: basePx * 0.82, color: '#888', fontFamily: 'monospace' }}>{proj.year}</span>
      </div>
      {proj.description && <p style={{ fontSize: basePx * 0.9, color: '#444', lineHeight: 1.65, marginBottom: 4 }}>{proj.description}</p>}
      {proj.tech && <div style={{ fontSize: basePx * 0.82, color: '#888', fontFamily: 'monospace' }}>{proj.tech}</div>}
      {(proj.url || proj.github) && (
        <div style={{ fontSize: basePx * 0.82, color: '#aaa', marginTop: 4, fontFamily: 'monospace' }}>
          {proj.url && <span style={{ marginRight: 12 }}>{proj.url}</span>}
          {proj.github && <span>{proj.github}</span>}
        </div>
      )}
    </div>
  )
}

function SectionHead({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'monospace', color: '#999', marginBottom: 16, paddingBottom: 8, borderBottom: '1px solid #f0f0f0' }}>{children}</div>
}

function SideSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'monospace', color: '#bbb', marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  )
}

function ContactLine({ label, val }: { label: string; val: string }) {
  if (!val) return null
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'monospace', color: '#bbb' }}>{label}</div>
      <div style={{ fontSize: 12, color: '#444', wordBreak: 'break-all' }}>{val}</div>
    </div>
  )
}
