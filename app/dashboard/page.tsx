'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Resume, Portfolio } from '@/lib/types'
import { getResumes, getPortfolios, createResume, createPortfolio, deleteResume, deletePortfolio, formatDate } from '@/lib/storage'
import { unpublishPortfolio } from '@/lib/sync'

export default function Dashboard() {
  const router = useRouter()
  const [resumes, setResumes] = useState<Resume[]>([])
  const [portfolios, setPortfolios] = useState<Portfolio[]>([])
  const [tab, setTab] = useState<'resumes' | 'portfolios'>('resumes')
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    setResumes(getResumes())
    setPortfolios(getPortfolios())
  }, [])

  function handleNewResume() {
    const r = createResume()
    router.push(`/resume/${r.id}`)
  }

  function handleNewPortfolio() {
    const p = createPortfolio()
    router.push(`/portfolio/${p.id}`)
  }

  function handleDeleteResume(id: string) {
    if (!confirm('Delete this resume?')) return
    deleteResume(id)
    setResumes(getResumes())
  }

  function handleDeletePortfolio(id: string) {
    if (!confirm('Delete this portfolio?')) return
    deletePortfolio(id)
    unpublishPortfolio(id)
    setPortfolios(getPortfolios())
  }

  function handleCopyLink(slug: string) {
    const url = `${window.location.origin}/p/${slug}`
    navigator.clipboard.writeText(url)
    setCopied(slug)
    setTimeout(() => setCopied(null), 1800)
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--fg)' }}>
      {/* Top bar */}
      <div style={{ borderBottom: '1px solid var(--border)', padding: '0 40px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500, letterSpacing: '0.05em' }}>
            resume.builder
          </span>
          <button
            onClick={tab === 'resumes' ? handleNewResume : handleNewPortfolio}
            style={{
              background: 'var(--fg)',
              color: 'var(--bg)',
              border: 'none',
              padding: '7px 16px',
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.02em',
              transition: 'opacity 150ms ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            New {tab === 'resumes' ? 'Resume' : 'Portfolio'}
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 40px' }}>
        {/* Heading */}
        <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em', marginBottom: 4 }}>
          Your documents
        </h1>
        <p style={{ fontSize: 13, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 40 }}>
          {resumes.length} resume{resumes.length !== 1 ? 's' : ''} · {portfolios.length} portfolio{portfolios.length !== 1 ? 's' : ''}
        </p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 32, borderBottom: '1px solid var(--border)' }}>
          {(['resumes', 'portfolios'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: tab === t ? '2px solid var(--fg)' : '2px solid transparent',
                padding: '10px 20px 10px 0',
                marginRight: 24,
                fontSize: 13,
                fontWeight: tab === t ? 600 : 400,
                color: tab === t ? 'var(--fg)' : 'var(--muted)',
                cursor: 'pointer',
                transition: 'color 100ms ease',
                letterSpacing: '0.01em',
              }}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Resumes list */}
        {tab === 'resumes' && (
          <div>
            {resumes.length === 0 ? (
              <EmptyState
                label="No resumes yet"
                sub="Create your first resume to get started"
                action="New Resume"
                onClick={handleNewResume}
              />
            ) : (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px 200px', gap: 0, padding: '8px 0', borderBottom: '1px solid var(--border)', marginBottom: 4 }}>
                  <ColHead>Title</ColHead>
                  <ColHead>Last edited</ColHead>
                  <ColHead>Actions</ColHead>
                </div>
                {resumes.map(r => (
                  <div
                    key={r.id}
                    style={{ display: 'grid', gridTemplateColumns: '1fr 160px 200px', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--border)', transition: 'background 100ms ease' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--hover)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{r.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{r.personal.name}</div>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>{formatDate(r.updatedAt)}</div>
                    <div style={{ display: 'flex', gap: 16, fontSize: 13 }}>
                      <TextAction onClick={() => router.push(`/resume/${r.id}`)}>Edit</TextAction>
                      <span style={{ color: 'var(--border)' }}>·</span>
                      <TextAction onClick={() => router.push(`/resume/${r.id}?preview=1`)}>Preview</TextAction>
                      <span style={{ color: 'var(--border)' }}>·</span>
                      <TextAction danger onClick={() => handleDeleteResume(r.id)}>Delete</TextAction>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Portfolios list */}
        {tab === 'portfolios' && (
          <div>
            {portfolios.length === 0 ? (
              <EmptyState
                label="No portfolios yet"
                sub="Create your first portfolio to share your work"
                action="New Portfolio"
                onClick={handleNewPortfolio}
              />
            ) : (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px 160px 180px', gap: 0, padding: '8px 0', borderBottom: '1px solid var(--border)', marginBottom: 4 }}>
                  <ColHead>Title</ColHead>
                  <ColHead>Slug</ColHead>
                  <ColHead>Last edited</ColHead>
                  <ColHead>Actions</ColHead>
                </div>
                {portfolios.map(p => (
                  <div
                    key={p.id}
                    style={{ display: 'grid', gridTemplateColumns: '1fr 200px 160px 180px', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--border)', transition: 'background 100ms ease' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--hover)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{p.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{p.headline}</div>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>/p/{p.slug}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>{formatDate(p.updatedAt)}</div>
                    <div style={{ display: 'flex', gap: 10, fontSize: 13, flexWrap: 'wrap' }}>
                      <TextAction onClick={() => router.push(`/portfolio/${p.id}`)}>Edit</TextAction>
                      <span style={{ color: 'var(--border)' }}>·</span>
                      <TextAction onClick={() => router.push(`/p/${p.slug}`)}>View</TextAction>
                      <span style={{ color: 'var(--border)' }}>·</span>
                      <TextAction onClick={() => handleCopyLink(p.slug)}>
                        {copied === p.slug ? 'Copied' : 'Share'}
                      </TextAction>
                      <span style={{ color: 'var(--border)' }}>·</span>
                      <TextAction danger onClick={() => handleDeletePortfolio(p.id)}>Delete</TextAction>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ColHead({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
      {children}
    </div>
  )
}

function TextAction({ children, onClick, danger }: { children: React.ReactNode; onClick: () => void; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'none',
        border: 'none',
        padding: 0,
        fontSize: 13,
        color: danger ? '#dc2626' : 'var(--accent)',
        cursor: 'pointer',
        fontWeight: 500,
        transition: 'opacity 100ms ease',
      }}
      onMouseEnter={e => (e.currentTarget.style.opacity = '0.65')}
      onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
    >
      {children}
    </button>
  )
}

function EmptyState({ label, sub, action, onClick }: { label: string; sub: string; action: string; onClick: () => void }) {
  return (
    <div style={{ padding: '64px 0', textAlign: 'center' }}>
      <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24 }}>{sub}</div>
      <button
        onClick={onClick}
        style={{
          background: 'var(--fg)',
          color: 'var(--bg)',
          border: 'none',
          padding: '9px 20px',
          fontSize: 13,
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'opacity 150ms ease',
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
      >
        {action}
      </button>
    </div>
  )
}
