'use client'
import { Resume, SkillGroup } from '@/lib/types'

interface Props { resume: Resume; onChange: (r: Resume) => void }
function genId() { return Math.random().toString(36).slice(2) }

export default function SkillsForm({ resume, onChange }: Props) {
  const items = resume.skills

  function add() {
    onChange({ ...resume, skills: [...items, { id: genId(), category: '', skills: '' }] })
  }

  function update(id: string, key: keyof SkillGroup, val: string) {
    onChange({ ...resume, skills: items.map(s => s.id === id ? { ...s, [key]: val } : s) })
  }

  function remove(id: string) {
    onChange({ ...resume, skills: items.filter(s => s.id !== id) })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.02em' }}>Skills</h2>
        <button onClick={add} style={addBtnStyle}>Add Group</button>
      </div>
      <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 24, lineHeight: 1.6 }}>
        Organize skills by category. Each row shows as a group in the resume.
      </p>
      {items.length === 0 && <p style={{ fontSize: 13, color: 'var(--muted)', fontStyle: 'italic' }}>No skill groups yet.</p>}
      {items.map((sg, i) => (
        <div key={sg.id} style={{ display: 'grid', gridTemplateColumns: '140px 1fr 60px', gap: 10, marginBottom: 12, alignItems: 'start' }}>
          <input
            value={sg.category}
            onChange={e => update(sg.id, 'category', e.target.value)}
            placeholder="Frontend"
            style={{ ...inp, fontWeight: 500 }}
          />
          <input
            value={sg.skills}
            onChange={e => update(sg.id, 'skills', e.target.value)}
            placeholder="React, TypeScript, CSS..."
            style={inp}
          />
          <button onClick={() => remove(sg.id)} style={delStyle}>Remove</button>
        </div>
      ))}
    </div>
  )
}

const inp: React.CSSProperties = { width: '100%', padding: '8px 10px', fontSize: 13, borderRadius: 0 }
const delStyle: React.CSSProperties = { background: 'none', border: 'none', fontSize: 12, color: '#dc2626', cursor: 'pointer', padding: 0 }
const addBtnStyle: React.CSSProperties = { background: 'none', border: '1px solid var(--border)', padding: '5px 12px', fontSize: 12, cursor: 'pointer' }
