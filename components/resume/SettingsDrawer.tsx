'use client'
import { Resume, FontFamily, FontScale, ColorTheme } from '@/lib/types'

interface Props { resume: Resume; onChange: (r: Resume) => void; onClose: () => void }

export default function SettingsDrawer({ resume, onChange, onClose }: Props) {
  const s = resume.settings
  function update(key: string, val: unknown) {
    const updated = { ...resume, settings: { ...s, [key]: val } }
    onChange(updated)
    if (key === 'colorTheme') document.documentElement.setAttribute('data-theme', val as string)
  }

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(0,0,0,0.08)' }} />
      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: 280,
        background: 'var(--bg)', borderLeft: '1px solid var(--border)',
        zIndex: 50, overflowY: 'auto', padding: '28px 24px',
        animation: 'slideIn 150ms ease',
      }}>
        <style>{`@keyframes slideIn { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600 }}>Settings</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: 'var(--muted)', lineHeight: 1 }}>×</button>
        </div>

        <Section title="Font Family">
          <RadioGroup
            options={[
              { value: 'geist', label: 'Geist Sans' },
              { value: 'serif', label: 'Lora Serif' },
              { value: 'mono', label: 'Geist Mono' },
            ]}
            value={s.fontFamily}
            onChange={v => update('fontFamily', v)}
          />
        </Section>

        <Section title="Font Scale">
          <RadioGroup
            options={[
              { value: 'compact', label: 'Compact' },
              { value: 'normal', label: 'Normal' },
              { value: 'spacious', label: 'Spacious' },
            ]}
            value={s.fontScale}
            onChange={v => update('fontScale', v)}
          />
        </Section>

        <Section title="Color Theme">
          <RadioGroup
            options={[
              { value: 'default', label: 'Default' },
              { value: 'warm', label: 'Warm' },
              { value: 'cool', label: 'Cool' },
              { value: 'dark', label: 'Dark' },
            ]}
            value={s.colorTheme}
            onChange={v => update('colorTheme', v)}
          />
        </Section>

        <Section title="Section Order">
          <p style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 12, lineHeight: 1.5 }}>
            Drag to reorder sections in your resume.
          </p>
          <SectionOrderList
            order={s.sectionOrder}
            onChange={order => update('sectionOrder', order)}
          />
        </Section>
      </div>
    </>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>{title}</div>
      {children}
    </div>
  )
}

function RadioGroup({ options, value, onChange }: { options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          style={{
            background: value === opt.value ? 'var(--fg)' : 'none',
            color: value === opt.value ? 'var(--bg)' : 'var(--fg)',
            border: '1px solid var(--border)',
            padding: '7px 12px',
            fontSize: 13,
            textAlign: 'left',
            cursor: 'pointer',
            transition: 'all 100ms ease',
            fontWeight: value === opt.value ? 500 : 400,
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

function SectionOrderList({ order, onChange }: { order: string[]; onChange: (o: string[]) => void }) {
  function moveUp(i: number) {
    if (i === 0) return
    const next = [...order]; [next[i - 1], next[i]] = [next[i], next[i - 1]]; onChange(next)
  }
  function moveDown(i: number) {
    if (i === order.length - 1) return
    const next = [...order]; [next[i], next[i + 1]] = [next[i + 1], next[i]]; onChange(next)
  }

  return (
    <div>
      {order.map((sec, i) => (
        <div key={sec} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontSize: 13, textTransform: 'capitalize' }}>{sec}</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => moveUp(i)} disabled={i === 0} style={{ background: 'none', border: 'none', cursor: i === 0 ? 'not-allowed' : 'pointer', fontSize: 14, color: i === 0 ? 'var(--border)' : 'var(--muted)', padding: '0 2px' }}>↑</button>
            <button onClick={() => moveDown(i)} disabled={i === order.length - 1} style={{ background: 'none', border: 'none', cursor: i === order.length - 1 ? 'not-allowed' : 'pointer', fontSize: 14, color: i === order.length - 1 ? 'var(--border)' : 'var(--muted)', padding: '0 2px' }}>↓</button>
          </div>
        </div>
      ))}
    </div>
  )
}
