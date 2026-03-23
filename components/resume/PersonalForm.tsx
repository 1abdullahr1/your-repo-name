'use client'
import { Resume } from '@/lib/types'

const CITIES = ['Lahore', 'Karachi', 'Islamabad', 'Peshawar', 'Quetta', 'Multan', 'Faisalabad', 'Rawalpindi', 'Other']

interface Props { resume: Resume; onChange: (r: Resume) => void }

export default function PersonalForm({ resume, onChange }: Props) {
  const p = resume.personal
  const set = (key: string, val: string) => onChange({ ...resume, personal: { ...p, [key]: val } })

  return (
    <div>
      <SectionTitle>Personal Information</SectionTitle>
      <Field label="Full Name">
        <input value={p.name} onChange={e => set('name', e.target.value)} placeholder="Your full name" style={inputStyle} />
      </Field>
      <Field label="Professional Title">
        <input value={p.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Full-Stack Developer" style={inputStyle} />
      </Field>
      <Field label="Email">
        <input value={p.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" type="email" style={inputStyle} />
      </Field>
      <Field label="Phone">
        <input value={p.phone} onChange={e => set('phone', e.target.value)} placeholder="+92 300 0000000" style={inputStyle} />
      </Field>
      <Field label="City">
        <select value={p.city} onChange={e => set('city', e.target.value)} style={{ ...inputStyle, appearance: 'none' as const }}>
          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </Field>
      <Field label="Website">
        <input value={p.website} onChange={e => set('website', e.target.value)} placeholder="yoursite.com" style={inputStyle} />
      </Field>
      <Field label="LinkedIn">
        <input value={p.linkedin} onChange={e => set('linkedin', e.target.value)} placeholder="linkedin.com/in/yourname" style={inputStyle} />
      </Field>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 24, letterSpacing: '-0.02em' }}>{children}</h2>
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: 'block', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '8px 10px',
  fontSize: 14,
  borderRadius: 0,
}
