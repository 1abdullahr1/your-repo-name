'use client'
import { Resume } from '@/lib/types'

interface Props { resume: Resume; onChange: (r: Resume) => void }

export default function SummaryForm({ resume, onChange }: Props) {
  return (
    <div>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, letterSpacing: '-0.02em' }}>Professional Summary</h2>
      <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 24, lineHeight: 1.6 }}>
        A short paragraph about your background, skills, and what you bring to the table.
      </p>
      <textarea
        value={resume.personal.summary}
        onChange={e => onChange({ ...resume, personal: { ...resume.personal, summary: e.target.value } })}
        placeholder="Experienced professional with..."
        rows={8}
        style={{ width: '100%', padding: '10px 12px', fontSize: 14, lineHeight: 1.7, borderRadius: 0, resize: 'vertical' }}
      />
      <div style={{ marginTop: 8, fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
        {resume.personal.summary.length} characters · aim for 50–200 words
      </div>
    </div>
  )
}
