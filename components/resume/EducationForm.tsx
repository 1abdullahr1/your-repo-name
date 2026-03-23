'use client'
import { Resume, Education } from '@/lib/types'

interface Props { resume: Resume; onChange: (r: Resume) => void }

function genId() { return Math.random().toString(36).slice(2) }

export default function EducationForm({ resume, onChange }: Props) {
  const items = resume.education

  function add() {
    const newEd: Education = { id: genId(), institution: '', degree: '', field: '', startYear: '', endYear: '', gpa: '', notes: '' }
    onChange({ ...resume, education: [...items, newEd] })
  }

  function update(id: string, key: keyof Education, val: string) {
    onChange({ ...resume, education: items.map(e => e.id === id ? { ...e, [key]: val } : e) })
  }

  function remove(id: string) {
    onChange({ ...resume, education: items.filter(e => e.id !== id) })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.02em' }}>Education</h2>
        <AddBtn onClick={add}>Add Education</AddBtn>
      </div>
      {items.length === 0 && <EmptyHint>No education entries yet.</EmptyHint>}
      {items.map((ed, i) => (
        <div key={ed.id} style={{ marginBottom: 32, paddingBottom: 32, borderBottom: i < items.length - 1 ? '1px solid var(--border)' : 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>Entry {i + 1}</span>
            <button onClick={() => remove(ed.id)} style={deleteStyle}>Remove</button>
          </div>
          <Field label="Institution">
            <input value={ed.institution} onChange={e => update(ed.id, 'institution', e.target.value)} placeholder="University of Engineering & Technology" style={inp} />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Degree">
              <input value={ed.degree} onChange={e => update(ed.id, 'degree', e.target.value)} placeholder="BSc" style={inp} />
            </Field>
            <Field label="Field of Study">
              <input value={ed.field} onChange={e => update(ed.id, 'field', e.target.value)} placeholder="Computer Science" style={inp} />
            </Field>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            <Field label="Start Year">
              <input value={ed.startYear} onChange={e => update(ed.id, 'startYear', e.target.value)} placeholder="2017" style={inp} />
            </Field>
            <Field label="End Year">
              <input value={ed.endYear} onChange={e => update(ed.id, 'endYear', e.target.value)} placeholder="2021" style={inp} />
            </Field>
            <Field label="GPA">
              <input value={ed.gpa} onChange={e => update(ed.id, 'gpa', e.target.value)} placeholder="3.7" style={inp} />
            </Field>
          </div>
          <Field label="Notes / Achievements">
            <textarea value={ed.notes} onChange={e => update(ed.id, 'notes', e.target.value)} rows={2} placeholder="Dean's list, thesis topic..." style={{ ...inp, resize: 'vertical', lineHeight: 1.6 }} />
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
function AddBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return <button onClick={onClick} style={{ background: 'none', border: '1px solid var(--border)', padding: '5px 12px', fontSize: 12, cursor: 'pointer', transition: 'border-color 100ms' }}>{children}</button>
}
function EmptyHint({ children }: { children: React.ReactNode }) {
  return <p style={{ fontSize: 13, color: 'var(--muted)', fontStyle: 'italic' }}>{children}</p>
}
const inp: React.CSSProperties = { width: '100%', padding: '8px 10px', fontSize: 13, borderRadius: 0 }
const deleteStyle: React.CSSProperties = { background: 'none', border: 'none', fontSize: 12, color: '#dc2626', cursor: 'pointer', padding: 0 }
