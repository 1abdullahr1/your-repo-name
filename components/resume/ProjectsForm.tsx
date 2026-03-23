'use client'
import { Resume, Project } from '@/lib/types'

interface Props { resume: Resume; onChange: (r: Resume) => void }
function genId() { return Math.random().toString(36).slice(2) }

export default function ProjectsForm({ resume, onChange }: Props) {
  const items = resume.projects

  function add() {
    const newP: Project = { id: genId(), name: '', description: '', tech: '', url: '', year: '' }
    onChange({ ...resume, projects: [...items, newP] })
  }

  function update(id: string, key: keyof Project, val: string) {
    onChange({ ...resume, projects: items.map(p => p.id === id ? { ...p, [key]: val } : p) })
  }

  function remove(id: string) {
    onChange({ ...resume, projects: items.filter(p => p.id !== id) })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.02em' }}>Projects</h2>
        <button onClick={add} style={addBtnStyle}>Add Project</button>
      </div>
      {items.length === 0 && <p style={{ fontSize: 13, color: 'var(--muted)', fontStyle: 'italic' }}>No projects yet.</p>}
      {items.map((proj, i) => (
        <div key={proj.id} style={{ marginBottom: 28, paddingBottom: 28, borderBottom: i < items.length - 1 ? '1px solid var(--border)' : 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>Project {i + 1}</span>
            <button onClick={() => remove(proj.id)} style={delStyle}>Remove</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: 12 }}>
            <Field label="Project Name">
              <input value={proj.name} onChange={e => update(proj.id, 'name', e.target.value)} placeholder="My Awesome Project" style={inp} />
            </Field>
            <Field label="Year">
              <input value={proj.year} onChange={e => update(proj.id, 'year', e.target.value)} placeholder="2024" style={inp} />
            </Field>
          </div>
          <Field label="Description">
            <textarea value={proj.description} onChange={e => update(proj.id, 'description', e.target.value)} rows={3} placeholder="What does this project do? What impact did it have?" style={{ ...inp, resize: 'vertical', lineHeight: 1.7 }} />
          </Field>
          <Field label="Tech Stack">
            <input value={proj.tech} onChange={e => update(proj.id, 'tech', e.target.value)} placeholder="React, Node.js, PostgreSQL" style={inp} />
          </Field>
          <Field label="URL / GitHub">
            <input value={proj.url} onChange={e => update(proj.id, 'url', e.target.value)} placeholder="github.com/you/project" style={inp} />
          </Field>
        </div>
      ))}
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: 'block', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</label>
      {children}
    </div>
  )
}
const inp: React.CSSProperties = { width: '100%', padding: '8px 10px', fontSize: 13, borderRadius: 0 }
const delStyle: React.CSSProperties = { background: 'none', border: 'none', fontSize: 12, color: '#dc2626', cursor: 'pointer', padding: 0 }
const addBtnStyle: React.CSSProperties = { background: 'none', border: '1px solid var(--border)', padding: '5px 12px', fontSize: 12, cursor: 'pointer' }
