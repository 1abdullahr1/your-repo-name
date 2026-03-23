'use client'
import { useEffect, useState, useCallback, useRef } from 'react'
import { useRouter, useParams, useSearchParams } from 'next/navigation'
import { Resume, ResumeTemplate, ColorTheme, FontFamily, FontScale } from '@/lib/types'
import { getResume, saveResume } from '@/lib/storage'
import PersonalForm from '@/components/resume/PersonalForm'
import EducationForm from '@/components/resume/EducationForm'
import ExperienceForm from '@/components/resume/ExperienceForm'
import SkillsForm from '@/components/resume/SkillsForm'
import ProjectsForm from '@/components/resume/ProjectsForm'
import SummaryForm from '@/components/resume/SummaryForm'
import ResumePreview from '@/components/resume/ResumePreview'
import SettingsDrawer from '@/components/resume/SettingsDrawer'

const NAV_ITEMS = ['personal', 'summary', 'experience', 'education', 'skills', 'projects'] as const
type Section = typeof NAV_ITEMS[number]

export default function ResumeBuilder() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  const id = params.id as string
  const [resume, setResume] = useState<Resume | null>(null)
  const [section, setSection] = useState<Section>('personal')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const previewOnlyMode = searchParams.get('preview') === '1'

  useEffect(() => {
    const r = getResume(id)
    if (!r) { router.replace('/dashboard'); return }
    setResume(r)
    document.documentElement.setAttribute('data-theme', r.settings.colorTheme)
  }, [id, router])

  const handleUpdate = useCallback((updated: Resume) => {
    setResume(updated)
    if (saveTimer.current) clearTimeout(saveTimer.current)
    setSaving(true)
    saveTimer.current = setTimeout(() => {
      saveResume(updated)
      setSaving(false)
    }, 600)
  }, [])

  async function handleExportPDF() {
    const { default: jsPDF } = await import('jspdf')
    const { default: html2canvas } = await import('html2canvas')
    const el = document.getElementById('resume-preview-root')
    if (!el) return
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff' })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
    const pdfW = pdf.internal.pageSize.getWidth()
    const pdfH = (canvas.height * pdfW) / canvas.width
    pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH)
    pdf.save(`${resume?.personal?.name ?? 'resume'}-resume.pdf`)
  }

  if (!resume) return <div style={{ background: 'var(--bg)', minHeight: '100vh' }} />

  if (previewOnlyMode) {
    return (
      <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: 40 }}>
        <div style={{ marginBottom: 24, display: 'flex', gap: 16, alignItems: 'center' }}>
          <button onClick={() => router.push(`/resume/${id}`)} style={{ background: 'none', border: '1px solid var(--border)', padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>
            Back to editor
          </button>
          <button onClick={handleExportPDF} style={{ background: 'var(--fg)', color: 'var(--bg)', border: 'none', padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>
            Export PDF
          </button>
        </div>
        <div id="resume-preview-root">
          <ResumePreview resume={resume} />
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg)', overflow: 'hidden' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', height: 52, borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <button
            onClick={() => router.push('/dashboard')}
            style={{ background: 'none', border: 'none', fontSize: 13, color: 'var(--muted)', cursor: 'pointer', padding: 0, fontFamily: 'var(--font-mono)' }}
          >
            dashboard
          </button>
          <span style={{ color: 'var(--border)' }}>/</span>
          <input
            value={resume.title}
            onChange={e => handleUpdate({ ...resume, title: e.target.value })}
            style={{ border: 'none', background: 'none', fontSize: 14, fontWeight: 500, color: 'var(--fg)', padding: 0, width: 220 }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
            {saving ? 'saving...' : 'saved'}
          </span>
          <TemplateToggle
            value={resume.settings.template}
            onChange={t => handleUpdate({ ...resume, settings: { ...resume.settings, template: t } })}
          />
          <button
            onClick={() => setSettingsOpen(true)}
            style={{ background: 'none', border: '1px solid var(--border)', padding: '5px 12px', fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font-mono)' }}
          >
            settings
          </button>
          <button
            onClick={handleExportPDF}
            style={{ background: 'var(--fg)', color: 'var(--bg)', border: 'none', padding: '6px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}
          >
            Export PDF
          </button>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Left sidebar */}
        <div style={{ width: 160, borderRight: '1px solid var(--border)', padding: '28px 0', flexShrink: 0 }}>
          {NAV_ITEMS.map(s => (
            <button
              key={s}
              onClick={() => setSection(s)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                background: section === s ? 'var(--hover)' : 'none',
                border: 'none',
                borderLeft: section === s ? '2px solid var(--fg)' : '2px solid transparent',
                padding: '9px 20px',
                fontSize: 13,
                fontWeight: section === s ? 600 : 400,
                color: section === s ? 'var(--fg)' : 'var(--muted)',
                cursor: 'pointer',
                textTransform: 'capitalize',
                letterSpacing: '0.01em',
                transition: 'all 100ms ease',
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Editor panel */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '32px 36px', maxWidth: 520 }}>
          {section === 'personal' && <PersonalForm resume={resume} onChange={handleUpdate} />}
          {section === 'summary' && <SummaryForm resume={resume} onChange={handleUpdate} />}
          {section === 'education' && <EducationForm resume={resume} onChange={handleUpdate} />}
          {section === 'experience' && <ExperienceForm resume={resume} onChange={handleUpdate} />}
          {section === 'skills' && <SkillsForm resume={resume} onChange={handleUpdate} />}
          {section === 'projects' && <ProjectsForm resume={resume} onChange={handleUpdate} />}
        </div>

        {/* Preview panel */}
        <div style={{ flex: 1, background: 'var(--surface)', overflowY: 'auto', borderLeft: '1px solid var(--border)' }}>
          <div style={{ padding: '24px 24px', minHeight: '100%' }}>
            <div id="resume-preview-root" style={{ background: '#fff', boxShadow: '0 1px 8px rgba(0,0,0,0.06)', minHeight: 900 }}>
              <ResumePreview resume={resume} />
            </div>
          </div>
        </div>
      </div>

      {settingsOpen && (
        <SettingsDrawer
          resume={resume}
          onChange={handleUpdate}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  )
}

function TemplateToggle({ value, onChange }: { value: ResumeTemplate; onChange: (t: ResumeTemplate) => void }) {
  const options: ResumeTemplate[] = ['minimal', 'classic', 'modern', 'compact']
  return (
    <div style={{ display: 'flex', border: '1px solid var(--border)' }}>
      {options.map(t => (
        <button
          key={t}
          onClick={() => onChange(t)}
          style={{
            background: value === t ? 'var(--fg)' : 'none',
            color: value === t ? 'var(--bg)' : 'var(--muted)',
            border: 'none',
            borderRight: t !== 'compact' ? '1px solid var(--border)' : 'none',
            padding: '5px 10px',
            fontSize: 11,
            fontFamily: 'var(--font-mono)',
            cursor: 'pointer',
            textTransform: 'capitalize',
            transition: 'all 100ms ease',
          }}
        >
          {t}
        </button>
      ))}
    </div>
  )
}
