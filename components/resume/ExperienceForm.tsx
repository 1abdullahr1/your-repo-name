'use client'
import { Resume, Experience } from '@/lib/types'

interface Props { resume: Resume; onChange: (r: Resume) => void }
function genId() { return Math.random().toString(36).slice(2) }

export default function ExperienceForm({ resume, onChange }: Props) {
  const items = resume.experience

  function add() {
    const newExp: Experience = { id: genId(), company: '', role: '', startDate: '', endDate: '', current: false, description: '' }
    onChange({ ...resume, experience: [...items, newExp] })
  }

  function update<K extends keyof Experience>(id: string, key: K, val: Experience[K]) {
    onChange({ ...resume, experience: items.map(e => e.id === id ? { ...e, [key]: val } : e) })
  }

  function remove(id: string) {
    onChange({ ...resume, experience: items.filter(e => e.id !== id) })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.02em' }}>Experience</h2>
        <button onClick={add} style={addBtnStyle}>Add Experience</button>
      </div>
      {items.length === 0 && <p style={{ fontSize: 13, color: 'var(--muted)', fontStyle: 'italic' }}>No experience entries yet.</p>}
      {items.map((exp, i) => (
        <div key={exp.id} style={{ marginBottom: 32, paddingBottom: 32, borderBottom: i < items.length - 1 ? '1px solid var(--border)' : 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>Entry {i + 1}</span>
            <button onClick={() => remove(exp.id)} style={delStyle}>Remove</button>
          </div>
          <Field label="Company">
            <input value={exp.company} onChange={e => update(exp.id, 'company', e.target.value)} placeholder="Acme Corp" style={inp} />
          </Field>
          <Field label="Role / Title">
            <input value={exp.role} onChange={e => update(exp.id, 'role', e.target.value)} placeholder="Senior Developer" style={inp} />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Start Date">
              <input value={exp.startDate} onChange={e => update(exp.id, 'startDate', e.target.value)} placeholder="Jan 2022" style={inp} />
            </Field>
            <Field label="End Date">
              <input value={exp.endDate} onChange={e => update(exp.id, 'endDate', e.target.value)} placeholder="Dec 2023" disabled={exp.current} style={{ ...inp, opacity: exp.current ? 0.4 : 1 }} />
            </Field>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <input type="checkbox" id={`cur-${exp.id}`} checked={exp.current} onChange={e => update(exp.id, 'current', e.target.checked)} style={{ margin: 0 }} />
            <label htmlFor={`cur-${exp.id}`} style={{ fontSize: 12, color: 'var(--muted)', cursor: 'pointer', fontFamily: 'var(--font-mono)' }}>Currently working here</label>
          </div>
          <Field label="Description">
            <textarea value={exp.description} onChange={e => update(exp.id, 'description', e.target.value)} rows={4} placeholder="Describe your responsibilities, achievements..." style={{ ...inp, resize: 'vertical', lineHeight: 1.7 }} />
          </Field>
        </div>
      ))}
    </div>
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
const inp: React.CSSProperties = { width: '100%', padding: '8px 10px', fontSize: 13, borderRadius: 0 }
const delStyle: React.CSSProperties = { background: 'none', border: 'none', fontSize: 12, color: '#dc2626', cursor: 'pointer', padding: 0 }
const addBtnStyle: React.CSSProperties = { background: 'none', border: '1px solid var(--border)', padding: '5px 12px', fontSize: 12, cursor: 'pointer' }
