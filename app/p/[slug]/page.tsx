'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Portfolio } from '@/lib/types'
import { fetchPortfolioBySlug } from '@/lib/sync'
import PortfolioPreview from '@/components/portfolio/PortfolioPreview'

type Status = 'loading' | 'found' | 'notfound' | 'error'

export default function PublicPortfolio() {
  const params = useParams()
  const slug = params.slug as string
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    fetchPortfolioBySlug(slug).then(p => {
      if (!p) { setStatus('notfound'); return }
      setPortfolio(p)
      setStatus('found')
      document.documentElement.setAttribute('data-theme', p.colorTheme)
    }).catch(() => setStatus('error'))
  }, [slug])

  if (status === 'loading') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <span style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>loading...</span>
      </div>
    )
  }

  if (status === 'notfound') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', color: 'var(--fg)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 16 }}>404</div>
          <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 8, letterSpacing: '-0.03em' }}>Portfolio not found</h1>
          <p style={{ fontSize: 14, color: 'var(--muted)' }}>
            The portfolio at{' '}
            <code style={{ fontFamily: 'var(--font-mono)', background: 'var(--surface)', padding: '2px 6px' }}>/p/{slug}</code>
            {' '}doesn't exist or hasn't been published yet.
          </p>
        </div>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', color: 'var(--fg)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 14, color: '#dc2626', marginBottom: 8 }}>Failed to load portfolio</div>
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>Check your connection and try again.</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--fg)' }}>
      <PortfolioPreview portfolio={portfolio!} />
    </div>
  )
}
