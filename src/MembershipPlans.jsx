import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

export default function MembershipPlans({ compact = false }) {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    supabase.from('membership_plans')
      .select('id,code,name,amount_cents,currency,billing_interval_count')
      .eq('is_active', true).in('code', ['weekly', 'monthly']).order('amount_cents')
      .then(({ data, error }) => {
        if (!active) return
        if (error) setError('Membership options are temporarily unavailable.')
        else setPlans(data || [])
        setLoading(false)
      })
    return () => { active = false }
  }, [])
  if (loading) return <p className="ge-muted">Loading weekly and monthly membership options…</p>
  if (error) return <p className="ge-muted">{error}</p>
  if (!plans.length) return <p className="ge-muted">No active membership options are currently available.</p>
  return <div className={compact ? 'ge-price-grid ge-price-grid-compact' : 'ge-price-grid'}>
    {plans.map(plan => <article className={plan.code === 'monthly' ? 'ge-price-featured' : ''} key={plan.id}>
      <span>{plan.code.toUpperCase()}</span>
      <strong>{new Intl.NumberFormat('en-ZA', { style: 'currency', currency: plan.currency || 'ZAR', maximumFractionDigits: 0 }).format(plan.amount_cents / 100)}</strong>
      <small>{plan.billing_interval_count} days of access</small>
    </article>)}
  </div>
}
