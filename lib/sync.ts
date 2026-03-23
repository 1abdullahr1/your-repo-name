import { supabase } from './supabase'
import { Portfolio } from './types'

export async function publishPortfolio(portfolio: Portfolio): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase not configured' }
  const { error } = await supabase
    .from('portfolios')
    .upsert({
      id: portfolio.id,
      slug: portfolio.slug,
      title: portfolio.title,
      data: portfolio,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'id' })
  if (error) return { error: error.message }
  return { error: null }
}

export async function fetchPortfolioBySlug(slug: string): Promise<Portfolio | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from('portfolios')
    .select('data')
    .eq('slug', slug)
    .single()
  if (error || !data) return null
  return data.data as Portfolio
}

export async function unpublishPortfolio(id: string): Promise<void> {
  if (!supabase) return
  await supabase.from('portfolios').delete().eq('id', id)
}
