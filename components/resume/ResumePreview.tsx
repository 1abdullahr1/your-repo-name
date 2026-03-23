'use client'
import { Resume, ResumeTemplate } from '@/lib/types'

interface Props { resume: Resume }

export default function ResumePreview({ resume }: Props) {
  const { settings } = resume
  const t = settings.template

  const fontMap: Record<string, string> = {
    geist: "'Geist', system-ui, sans-serif",
    serif: "'Lora', Georgia, serif",
    mono: "'Geist Mono', monospace",
  }
  const scaleMap: Record<string, number> = { compact: 12, normal: 13, spacious: 14 }
  const baseFont = fontMap[settings.fontFamily] || fontMap.geist
  const basePx = scaleMap[settings.fontScale] || 13

  if (t === 'minimal') return <MinimalTemplate resume={resume} baseFont={baseFont} basePx={basePx} />
  if (t === 'classic') return <ClassicTemplate resume={resume} baseFont={baseFont} basePx={basePx} />
  if (t === 'modern') return <ModernTemplate resume={resume} baseFont={baseFont} basePx={basePx} />
  if (t === 'compact') return <CompactTemplate resume={resume} baseFont={baseFont} basePx={basePx} />
  return <MinimalTemplate resume={resume} baseFont={baseFont} basePx={basePx} />
}

// ─────────────────────────────────────────────────────────────────
// MINIMAL TEMPLATE
// ─────────────────────────────────────────────────────────────────
function MinimalTemplate({ resume, baseFont, basePx }: { resume: Resume; baseFont: string; basePx: number }) {
  const { personal, education, experience, projects, skills, settings } = resume
  const sections = settings.sectionOrder

  return (
    <div style={{ fontFamily: baseFont, fontSize: basePx, lineHeight: 1.6, color: '#111', background: '#fff', padding: '52px 56px', minHeight: 900 }}>
      {/* Header */}
      <div style={{ marginBottom: 32, paddingBottom: 20, borderBottom: '1px solid #e5e7eb' }}>
        <h1 style={{ fontSize: basePx * 2.1, fontWeight: 700, letterSpacing: '-0.04em', marginBottom: 4, lineHeight: 1.1 }}>{personal.name}</h1>
        <div style={{ fontSize: basePx * 1.05, color: '#555', marginBottom: 10 }}>{personal.title}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px', fontSize: basePx * 0.9, color: '#666' }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.city && <span>{personal.city}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>

      {/* Ordered sections */}
      {sections.map(sec => {
        if (sec === 'summary' && personal.summary) return (
          <Section key="summary" title="Summary">
            <p style={{ fontSize: basePx, lineHeight: 1.75, color: '#333' }}>{personal.summary}</p>
          </Section>
        )
        if (sec === 'experience' && experience.length > 0) return (
          <Section key="experience" title="Experience">
            {experience.map(exp => (
              <div key={exp.id} style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontWeight: 600, fontSize: basePx * 1.05 }}>{exp.role}</span>
                  <span style={{ fontSize: basePx * 0.85, color: '#888', fontFamily: 'monospace' }}>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <div style={{ fontSize: basePx * 0.95, color: '#555', marginBottom: 6 }}>{exp.company}</div>
                <div style={{ fontSize: basePx * 0.92, color: '#444', lineHeight: 1.7 }}>{exp.description}</div>
              </div>
            ))}
          </Section>
        )
        if (sec === 'education' && education.length > 0) return (
          <Section key="education" title="Education">
            {education.map(ed => (
              <div key={ed.id} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 600 }}>{ed.institution}</span>
                  <span style={{ fontSize: basePx * 0.85, color: '#888', fontFamily: 'monospace' }}>{ed.startYear} – {ed.endYear}</span>
                </div>
                <div style={{ fontSize: basePx * 0.92, color: '#555' }}>{ed.degree}{ed.field ? `, ${ed.field}` : ''}{ed.gpa ? ` · GPA ${ed.gpa}` : ''}</div>
                {ed.notes && <div style={{ fontSize: basePx * 0.88, color: '#777', marginTop: 3 }}>{ed.notes}</div>}
              </div>
            ))}
          </Section>
        )
        if (sec === 'skills' && skills.length > 0) return (
          <Section key="skills" title="Skills">
            {skills.map(sg => (
              <div key={sg.id} style={{ display: 'flex', gap: 12, marginBottom: 6, fontSize: basePx * 0.92 }}>
                <span style={{ fontWeight: 600, minWidth: 100, color: '#333' }}>{sg.category}</span>
                <span style={{ color: '#555' }}>{sg.skills}</span>
              </div>
            ))}
          </Section>
        )
        if (sec === 'projects' && projects.length > 0) return (
          <Section key="projects" title="Projects">
            {projects.map(proj => (
              <div key={proj.id} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 600 }}>{proj.name}</span>
                  <span style={{ fontSize: basePx * 0.85, color: '#888', fontFamily: 'monospace' }}>{proj.year}</span>
                </div>
                <div style={{ fontSize: basePx * 0.92, color: '#444', lineHeight: 1.65, marginBottom: 3 }}>{proj.description}</div>
                {proj.tech && <div style={{ fontSize: basePx * 0.85, color: '#777', fontFamily: 'monospace' }}>{proj.tech}</div>}
                {proj.url && <div style={{ fontSize: basePx * 0.85, color: '#888' }}>{proj.url}</div>}
              </div>
            ))}
          </Section>
        )
        return null
      })}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ fontSize: 10, fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#999', marginBottom: 12, paddingBottom: 6, borderBottom: '1px solid #f0f0f0' }}>{title}</div>
      {children}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// CLASSIC TEMPLATE
// ─────────────────────────────────────────────────────────────────
function ClassicTemplate({ resume, baseFont, basePx }: { resume: Resume; baseFont: string; basePx: number }) {
  const { personal, education, experience, projects, skills, settings } = resume
  const sections = settings.sectionOrder

  return (
    <div style={{ fontFamily: baseFont, fontSize: basePx, lineHeight: 1.65, color: '#1a1a1a', background: '#fff', padding: '48px 52px' }}>
      <div style={{ textAlign: 'center', marginBottom: 28, paddingBottom: 22, borderBottom: '2px solid #1a1a1a' }}>
        <h1 style={{ fontSize: basePx * 2.4, fontWeight: 700, letterSpacing: '0.02em', marginBottom: 6, textTransform: 'uppercase' }}>{personal.name}</h1>
        <div style={{ fontSize: basePx, color: '#444', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>{personal.title}</div>
        <div style={{ fontSize: basePx * 0.88, color: '#666', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '4px 20px' }}>
          {[personal.email, personal.phone, personal.city, personal.linkedin].filter(Boolean).map((v, i) => <span key={i}>{v}</span>)}
        </div>
      </div>

      {sections.map(sec => {
        if (sec === 'summary' && personal.summary) return (
          <ClassicSection key="summary" title="Professional Summary">
            <p style={{ textAlign: 'center', fontStyle: 'italic', color: '#444', lineHeight: 1.8 }}>{personal.summary}</p>
          </ClassicSection>
        )
        if (sec === 'experience' && experience.length > 0) return (
          <ClassicSection key="experience" title="Work Experience">
            {experience.map(exp => (
              <div key={exp.id} style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                  <span style={{ fontWeight: 700, fontSize: basePx * 1.05 }}>{exp.company}</span>
                  <span style={{ fontSize: basePx * 0.85, color: '#666', fontFamily: 'monospace' }}>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <div style={{ fontStyle: 'italic', color: '#555', marginBottom: 6, fontSize: basePx * 0.95 }}>{exp.role}</div>
                <div style={{ color: '#444', lineHeight: 1.7, fontSize: basePx * 0.92 }}>{exp.description}</div>
              </div>
            ))}
          </ClassicSection>
        )
        if (sec === 'education' && education.length > 0) return (
          <ClassicSection key="education" title="Education">
            {education.map(ed => (
              <div key={ed.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{ed.institution}</div>
                  <div style={{ fontSize: basePx * 0.92, color: '#555', fontStyle: 'italic' }}>{ed.degree}{ed.field ? `, ${ed.field}` : ''}</div>
                  {ed.notes && <div style={{ fontSize: basePx * 0.88, color: '#777' }}>{ed.notes}</div>}
                </div>
                <div style={{ fontSize: basePx * 0.85, color: '#777', fontFamily: 'monospace', textAlign: 'right' }}>
                  <div>{ed.startYear} – {ed.endYear}</div>
                  {ed.gpa && <div>GPA {ed.gpa}</div>}
                </div>
              </div>
            ))}
          </ClassicSection>
        )
        if (sec === 'skills' && skills.length > 0) return (
          <ClassicSection key="skills" title="Skills">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 24px' }}>
              {skills.map(sg => (
                <div key={sg.id} style={{ fontSize: basePx * 0.92 }}>
                  <span style={{ fontWeight: 700 }}>{sg.category}: </span>
                  <span style={{ color: '#444' }}>{sg.skills}</span>
                </div>
              ))}
            </div>
          </ClassicSection>
        )
        if (sec === 'projects' && projects.length > 0) return (
          <ClassicSection key="projects" title="Projects">
            {projects.map(proj => (
              <div key={proj.id} style={{ marginBottom: 14 }}>
                <div style={{ fontWeight: 700 }}>{proj.name} {proj.year && <span style={{ fontWeight: 400, color: '#888', fontSize: basePx * 0.85 }}>({proj.year})</span>}</div>
                <div style={{ fontSize: basePx * 0.92, color: '#444', lineHeight: 1.65 }}>{proj.description}</div>
                {proj.tech && <div style={{ fontSize: basePx * 0.85, color: '#666', fontFamily: 'monospace', marginTop: 2 }}>{proj.tech}</div>}
              </div>
            ))}
          </ClassicSection>
        )
        return null
      })}
    </div>
  )
}

function ClassicSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, paddingBottom: 5, borderBottom: '1px solid #1a1a1a' }}>{title}</div>
      {children}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// MODERN TEMPLATE
// ─────────────────────────────────────────────────────────────────
function ModernTemplate({ resume, baseFont, basePx }: { resume: Resume; baseFont: string; basePx: number }) {
  const { personal, education, experience, projects, skills, settings } = resume
  const sections = settings.sectionOrder

  return (
    <div style={{ fontFamily: baseFont, fontSize: basePx, display: 'flex', background: '#fff', minHeight: 900 }}>
      {/* Left column */}
      <div style={{ width: 220, background: '#0f172a', color: '#f1f5f9', padding: '40px 24px', flexShrink: 0 }}>
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: basePx * 1.6, fontWeight: 700, lineHeight: 1.2, marginBottom: 8, letterSpacing: '-0.02em' }}>{personal.name}</h1>
          <div style={{ fontSize: basePx * 0.9, color: '#94a3b8', lineHeight: 1.5 }}>{personal.title}</div>
        </div>
        <div style={{ marginBottom: 28 }}>
          <SideLabel>Contact</SideLabel>
          {[
            { label: 'Email', val: personal.email },
            { label: 'Phone', val: personal.phone },
            { label: 'City', val: personal.city },
            { label: 'Web', val: personal.website },
            { label: 'LinkedIn', val: personal.linkedin },
          ].filter(x => x.val).map(x => (
            <div key={x.label} style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b', fontFamily: 'monospace', marginBottom: 1 }}>{x.label}</div>
              <div style={{ fontSize: basePx * 0.85, color: '#cbd5e1', wordBreak: 'break-all' }}>{x.val}</div>
            </div>
          ))}
        </div>
        {skills.length > 0 && (
          <div>
            <SideLabel>Skills</SideLabel>
            {skills.map(sg => (
              <div key={sg.id} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: basePx * 0.82, fontWeight: 600, color: '#94a3b8', marginBottom: 3 }}>{sg.category}</div>
                <div style={{ fontSize: basePx * 0.82, color: '#cbd5e1', lineHeight: 1.6 }}>{sg.skills}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right column */}
      <div style={{ flex: 1, padding: '40px 32px' }}>
        {personal.summary && (
          <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid #e5e7eb' }}>
            <p style={{ color: '#374151', lineHeight: 1.8, fontSize: basePx * 0.95 }}>{personal.summary}</p>
          </div>
        )}
        {sections.filter(s => s !== 'summary' && s !== 'skills').map(sec => {
          if (sec === 'experience' && experience.length > 0) return (
            <ModernSection key="experience" title="Experience">
              {experience.map(exp => (
                <div key={exp.id} style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 }}>
                    <span style={{ fontWeight: 700, fontSize: basePx * 1.05, color: '#111' }}>{exp.role}</span>
                    <span style={{ fontSize: basePx * 0.82, color: '#9ca3af', fontFamily: 'monospace' }}>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <div style={{ fontSize: basePx * 0.92, color: '#0066FF', fontWeight: 500, marginBottom: 6 }}>{exp.company}</div>
                  <div style={{ fontSize: basePx * 0.9, color: '#4b5563', lineHeight: 1.7 }}>{exp.description}</div>
                </div>
              ))}
            </ModernSection>
          )
          if (sec === 'education' && education.length > 0) return (
            <ModernSection key="education" title="Education">
              {education.map(ed => (
                <div key={ed.id} style={{ marginBottom: 14 }}>
                  <div style={{ fontWeight: 700, color: '#111' }}>{ed.institution}</div>
                  <div style={{ fontSize: basePx * 0.92, color: '#555' }}>{ed.degree}{ed.field ? `, ${ed.field}` : ''}</div>
                  <div style={{ fontSize: basePx * 0.85, color: '#9ca3af', fontFamily: 'monospace' }}>{ed.startYear}–{ed.endYear}{ed.gpa ? ` · GPA ${ed.gpa}` : ''}</div>
                </div>
              ))}
            </ModernSection>
          )
          if (sec === 'projects' && projects.length > 0) return (
            <ModernSection key="projects" title="Projects">
              {projects.map(proj => (
                <div key={proj.id} style={{ marginBottom: 14 }}>
                  <div style={{ fontWeight: 700, color: '#111' }}>{proj.name} {proj.year && <span style={{ fontWeight: 400, color: '#9ca3af', fontSize: basePx * 0.85 }}>{proj.year}</span>}</div>
                  <div style={{ fontSize: basePx * 0.9, color: '#4b5563', lineHeight: 1.65 }}>{proj.description}</div>
                  {proj.tech && <div style={{ fontSize: basePx * 0.83, color: '#6b7280', fontFamily: 'monospace', marginTop: 3 }}>{proj.tech}</div>}
                </div>
              ))}
            </ModernSection>
          )
          return null
        })}
      </div>
    </div>
  )
}

function SideLabel({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#475569', fontFamily: 'monospace', marginBottom: 12, paddingBottom: 5, borderBottom: '1px solid #1e293b' }}>{children}</div>
}

function ModernSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700, color: '#0066FF', marginBottom: 14, fontFamily: 'monospace' }}>{title}</div>
      {children}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// COMPACT TEMPLATE
// ─────────────────────────────────────────────────────────────────
function CompactTemplate({ resume, baseFont, basePx }: { resume: Resume; baseFont: string; basePx: number }) {
  const { personal, education, experience, projects, skills, settings } = resume
  const sections = settings.sectionOrder
  const px = Math.max(basePx - 1, 11)

  return (
    <div style={{ fontFamily: baseFont, fontSize: px, lineHeight: 1.5, color: '#111', background: '#fff', padding: '36px 44px' }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h1 style={{ fontSize: px * 1.9, fontWeight: 700, letterSpacing: '-0.03em' }}>{personal.name}</h1>
          <div style={{ fontSize: px * 0.88, color: '#666', fontFamily: 'monospace', textAlign: 'right' }}>
            <div>{personal.email}</div>
            <div>{personal.phone} · {personal.city}</div>
          </div>
        </div>
        <div style={{ fontSize: px * 0.95, color: '#444', marginTop: 2 }}>{personal.title}{personal.linkedin && ` · ${personal.linkedin}`}</div>
      </div>
      <div style={{ borderTop: '1.5px solid #111', marginBottom: 16 }} />

      {sections.map(sec => {
        if (sec === 'summary' && personal.summary) return (
          <CompactSection key="summary" title="Summary">
            <p style={{ color: '#333', lineHeight: 1.65 }}>{personal.summary}</p>
          </CompactSection>
        )
        if (sec === 'experience' && experience.length > 0) return (
          <CompactSection key="experience" title="Experience">
            {experience.map(exp => (
              <div key={exp.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0 16px', marginBottom: 12 }}>
                <div>
                  <span style={{ fontWeight: 700 }}>{exp.role}</span><span style={{ color: '#555' }}> — {exp.company}</span>
                  <div style={{ color: '#444', lineHeight: 1.6, marginTop: 2, fontSize: px * 0.92 }}>{exp.description}</div>
                </div>
                <div style={{ fontSize: px * 0.82, color: '#888', fontFamily: 'monospace', whiteSpace: 'nowrap', paddingTop: 1 }}>{exp.startDate}–{exp.current ? 'Now' : exp.endDate}</div>
              </div>
            ))}
          </CompactSection>
        )
        if (sec === 'education' && education.length > 0) return (
          <CompactSection key="education" title="Education">
            {education.map(ed => (
              <div key={ed.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span><span style={{ fontWeight: 600 }}>{ed.institution}</span> · {ed.degree}{ed.field ? `, ${ed.field}` : ''}</span>
                <span style={{ color: '#888', fontFamily: 'monospace', fontSize: px * 0.85 }}>{ed.startYear}–{ed.endYear}</span>
              </div>
            ))}
          </CompactSection>
        )
        if (sec === 'skills' && skills.length > 0) return (
          <CompactSection key="skills" title="Skills">
            {skills.map(sg => (
              <div key={sg.id} style={{ fontSize: px * 0.92, marginBottom: 3 }}>
                <span style={{ fontWeight: 600 }}>{sg.category}: </span><span style={{ color: '#444' }}>{sg.skills}</span>
              </div>
            ))}
          </CompactSection>
        )
        if (sec === 'projects' && projects.length > 0) return (
          <CompactSection key="projects" title="Projects">
            {projects.map(proj => (
              <div key={proj.id} style={{ marginBottom: 8 }}>
                <span style={{ fontWeight: 600 }}>{proj.name}</span>
                {proj.year && <span style={{ color: '#888', fontFamily: 'monospace', fontSize: px * 0.85 }}> ({proj.year})</span>}
                {proj.tech && <span style={{ color: '#666' }}> · {proj.tech}</span>}
                <div style={{ color: '#444', fontSize: px * 0.9 }}>{proj.description}</div>
              </div>
            ))}
          </CompactSection>
        )
        return null
      })}
    </div>
  )
}

function CompactSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700, color: '#777', marginBottom: 8, fontFamily: 'monospace' }}>{title}</div>
      {children}
    </div>
  )
}
