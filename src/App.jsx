import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { supabase } from './lib/supabase'
import HomePage from './HomePage.jsx'
import MembershipPlans from './MembershipPlans.jsx'

/* ───── styles object (inline CSS to keep single-file) ───── */
const S = {
  page: { minHeight: '100vh', background: '#0a0a0a', color: '#d4af37', fontFamily: "'Segoe UI',system-ui,sans-serif" },
  hdr: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid #1a1a1a', background: '#0d0d0d' },
  logo: { fontSize: '1.4rem', fontWeight: 700, letterSpacing: '0.15em', color: '#d4af37', textDecoration: 'none' },
  nav: { display: 'flex', gap: '1rem', alignItems: 'center' },
  navLink: { color: '#b0b0b0', textDecoration: 'none', fontSize: '0.85rem', padding: '0.4rem 0.6rem', borderRadius: 4 },
  btn: { background: '#d4af37', color: '#0a0a0a', border: 'none', padding: '0.5rem 1.2rem', borderRadius: 4, cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' },
  btnOut: { background: 'transparent', color: '#d4af37', border: '1px solid #d4af37', padding: '0.5rem 1.2rem', borderRadius: 4, cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' },
  card: { background: '#111', border: '1px solid #1a1a1a', borderRadius: 8, padding: '1.5rem', margin: '1rem 0' },
  input: { width: '100%', padding: '0.6rem', background: '#0a0a0a', border: '1px solid #333', color: '#d4af37', borderRadius: 4, marginBottom: '0.8rem', boxSizing: 'border-box' },
  section: { maxWidth: 900, margin: '2rem auto', padding: '0 1rem' },
  h1: { fontSize: '1.8rem', fontWeight: 700, color: '#d4af37', marginBottom: '0.5rem' },
  h2: { fontSize: '1.3rem', fontWeight: 600, color: '#d4af37', marginBottom: '0.5rem' },
  p: { color: '#999', lineHeight: 1.6, fontSize: '0.9rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '1rem', margin: '1rem 0' },
  priceCard: { background: '#111', border: '1px solid #1a1a1a', borderRadius: 8, padding: '1.2rem', textAlign: 'center' },
  price: { fontSize: '1.5rem', fontWeight: 700, color: '#d4af37', margin: '0.3rem 0' },
  comingSoon: { textAlign: 'center', padding: '4rem 1rem', background: '#111', border: '1px solid #1a1a1a', borderRadius: 8, margin: '2rem 0' },
  roleBadge: { display: 'inline-block', padding: '0.2rem 0.6rem', borderRadius: 4, fontSize: '0.75rem', fontWeight: 600, background: '#1a1a1a', color: '#d4af37', border: '1px solid #333' },
  adminToggle: { marginTop: '0.5rem', background: '#1a0a00', border: '1px solid #d4af37', color: '#d4af37', padding: '0.3rem 0.8rem', borderRadius: 4, cursor: 'pointer', fontSize: '0.8rem' },
  footer: { textAlign: 'center', padding: '2rem', color: '#444', fontSize: '0.8rem', borderTop: '1px solid #1a1a1a', marginTop: '3rem' }
}

/* ───── AuthPages ───── */
function AuthPages() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const requestedRole = new URLSearchParams(location.search).get('role')
  const loginTitle = requestedRole === 'lister' ? 'ELITE LISTER LOGIN' : 'MEMBER LOGIN'

  async function handleAuth(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      navigate('/feed')
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }

  return (
    <div style={{ ...S.page, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ ...S.card, width: 400, maxWidth: '90vw' }}>
        <p style={{ color: '#b99a61', textAlign: 'center', letterSpacing: '.2em', fontSize: '.68rem', marginBottom: '.8rem' }}>PRIVATE • PREMIUM • EXCLUSIVE</p>
        <h1 style={{ ...S.h1, textAlign: 'center', marginBottom: '1.5rem' }}> {loginTitle} </h1>
        <form onSubmit={handleAuth}>
          <input style={S.input} type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="username" />
          <input style={S.input} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" />
          <button style={{ ...S.btn, width: '100%' }} disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
        {error && <p style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '1rem', textAlign: 'center' }}>{error}</p>}
        <p style={{ textAlign: 'center', marginTop: '1.2rem' }}><Link to="/" style={{ color: '#b99a61', fontSize: '.8rem' }}>Back to GOLDEN ELITE</Link></p>
      </div>
    </div>
  )
}

/* ───── Protected Shell ───── */
function AppShell() {
  const [user, setUser] = useState(null)
  const [adminUser, setAdminUser] = useState(null)
  const [previewRole, setPreviewRole] = useState('member')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    let active = true
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!active) return
      if (session?.user) setUser(session.user)
      else navigate('/login', { replace: true })
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) setUser(session.user)
      else { setUser(null); setAdminUser(null); navigate('/login', { replace: true }) }
    })
    return () => { active = false; subscription.unsubscribe() }
  }, [navigate])

  useEffect(() => {
    if (!user) return
    let active = true
    supabase.from('admin_users').select('id,email,role,is_active')
      .eq('auth_provider_subject', user.id).eq('is_active', true).maybeSingle()
      .then(({ data, error }) => {
        if (!active) return
        setAdminUser(error ? null : data)
      })
    return () => { active = false }
  }, [user])

  async function handleSignOut() {
    await supabase.auth.signOut()
    navigate('/login', { replace: true })
  }

  if (loading) return <div style={{ ...S.page, padding: '4rem', textAlign: 'center' }}>Loading secure session…</div>
  if (!user) return <Navigate to="/login" replace />
  const isOwner = adminUser?.is_active && adminUser?.role === 'owner'
  const navItems = [
    { path: '/feed', label: 'Elite Feed' },
    { path: '/discover', label: 'Discover Listers' },
    { path: '/member', label: 'Member Dashboard' },
    ...(isOwner ? [{ path: '/lister', label: 'Lister Preview' }, { path: '/admin', label: 'Admin Dashboard' }] : []),
  ]

  return (
    <div style={S.page}>
      <header style={{ ...S.hdr, flexWrap: 'wrap' }}>
        <Link to="/feed" style={S.logo}>GOLDEN ELITE</Link>
        <nav style={{ ...S.nav, flexWrap: 'wrap' }}>
          {navItems.map(n => <Link key={n.path} to={n.path} style={{ ...S.navLink, ...(location.pathname === n.path ? { color: '#d4af37' } : {}) }}>{n.label}</Link>)}
          <span style={S.roleBadge}>{isOwner ? 'OWNER TEST ACCESS' : 'MEMBER'}</span>
          <button style={S.btnOut} onClick={handleSignOut}>Sign Out</button>
        </nav>
      </header>
      {isOwner && <div style={{ ...S.section, marginTop: '1rem', marginBottom: 0 }}>
        <div style={{ ...S.card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div><strong style={{ color: '#d4af37' }}>Master test login</strong><p style={S.p}>Switch the interface preview. Real database permissions remain tied to your owner account.</p></div>
          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
            {['member', 'lister', 'admin'].map(r => <button key={r} style={previewRole === r ? S.btn : S.btnOut} onClick={() => setPreviewRole(r)}>{r[0].toUpperCase() + r.slice(1)} view</button>)}
          </div>
        </div>
      </div>}
      <Routes>
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/lister/:id" element={<ListerProfilePage />} />
        <Route path="/member" element={<MemberDashboard />} />
        <Route path="/lister" element={isOwner && previewRole === 'lister' ? <ListerDashboard preview /> : <AccessDenied />} />
        <Route path="/admin" element={isOwner && previewRole === 'admin' ? <AdminDashboard /> : <AccessDenied />} />
        <Route path="/red-door" element={<ComingSoonPage title="Red Door Room" />} />
        <Route path="*" element={<Navigate to="/feed" replace />} />
      </Routes>
      <footer style={S.footer}>&copy; {new Date().getFullYear()} GOLDEN ELITE — Private Platform</footer>
    </div>
  )
}

/* ───── Pages ───── */
function FeedPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [blocked, setBlocked] = useState(false)
  useEffect(() => {
    let active = true
    supabase.from('elite_feed_posts').select('id,title,body,post_type,published_at')
      .eq('is_published', true).order('published_at', { ascending: false }).limit(30)
      .then(({ data, error }) => {
        if (!active) return
        if (error) setBlocked(true)
        else setPosts(data || [])
        setLoading(false)
      })
    return () => { active = false }
  }, [])
  return (
    <div style={S.section}>
      <h1 style={S.h1}>Elite Feed</h1>
      <p style={S.p}>Posts and articles published by approved Elite Listers.</p>
      {loading && <div style={S.card}>Loading feed…</div>}
      {blocked && <div style={S.card}><p style={S.p}>Feed access is restricted until your account has the required active membership.</p></div>}
      {!loading && !blocked && posts.length === 0 && <div style={S.card}><p style={S.p}>Your feed is ready. Published posts will appear here when available.</p></div>}
      {posts.map(post => <article key={post.id} style={S.card}>
        <span style={S.roleBadge}>{(post.post_type || 'POST').toUpperCase()}</span>
        {post.title && <h2 style={{ ...S.h2, marginTop: '.7rem' }}>{post.title}</h2>}
        <p style={{ ...S.p, whiteSpace: 'pre-wrap' }}>{post.body}</p>
        <small style={{ color: '#777' }}>{post.published_at ? new Date(post.published_at).toLocaleDateString('en-ZA') : ''}</small>
      </article>)}
      <div style={S.comingSoon}><h2 style={S.h2}>Red Door Room</h2><p style={S.p}>VVIP • Coming soon</p></div>
    </div>
  )
}

function DiscoverPage() {
  return (
    <div style={S.section}>
      <h1 style={S.h1}>Discover Elite Listers</h1>
      <div style={S.card}>
        <p style={S.p}>Browse verified Elite Listers in the community.</p>
        <p style={{ ...S.p, fontStyle: 'italic', marginTop: '0.5rem' }}>No listers available yet.</p>
      </div>
    </div>
  )
}

function ListerProfilePage() {
  const { id } = { id: 'lister-001' }
  return (
    <div style={S.section}>
      <h1 style={S.h1}>Lister Profile</h1>
      <div style={S.card}>
        <p style={S.p}>Profile page for Lister {id}.</p>
        <p style={{ ...S.p, fontStyle: 'italic', marginTop: '0.5rem' }}>Profile details will appear when data is available.</p>
      </div>
    </div>
  )
}

function MemberDashboard() {
  return (
    <div style={S.section}>
      <h1 style={S.h1}>Member Dashboard</h1>
      <div style={S.card}>
        <h2 style={S.h2}>Membership options</h2>
        <p style={S.p}>The daily plan has been cancelled. Only the weekly and monthly options are shown. Payments are not activated in this preview.</p>
        <MembershipPlans />
      </div>
    </div>
  )
}

function ListerDashboard({ preview = false }) {
  return (
    <div style={S.section}>
      <h1 style={S.h1}>Elite Lister Dashboard</h1>
      {preview && <p style={S.p}>Owner-only preview. This does not grant publishing permissions to another account.</p>}
      <div style={S.card}>
        <h2 style={S.h2}>Your listing journey</h2>
        <p style={S.p}>Manage your profile, posts, enquiries and eligible content from one private dashboard.</p>
        <div style={S.grid}>
          <div style={S.priceCard}><p style={S.p}>Introductory period</p><p style={S.price}>2 months free</p></div>
          <div style={S.priceCard}><p style={S.p}>Thereafter</p><p style={S.price}>R200 / month</p></div>
        </div>
        <p style={S.p}>Applications, age checks, identity verification and approval are required before publication. Payment actions are not enabled in this preview.</p>
      </div>
    </div>
  )
}

function AdminDashboard() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    supabase.from('creator_applications')
      .select('id,display_name,contact_email,city,status,identity_verification_status,age_verification_status,submitted_at')
      .order('submitted_at', { ascending: false }).limit(50)
      .then(({ data, error }) => {
        if (!active) return
        if (error) setError(error.message)
        else setApplications(data || [])
        setLoading(false)
      })
    return () => { active = false }
  }, [])
  return (
    <div style={S.section}>
      <h1 style={S.h1}>Admin Dashboard</h1>
      <p style={S.p}>Owner-only control panel. Application review is read-only in this first preview.</p>
      <div style={S.grid}>
        <div style={S.priceCard}><p style={S.p}>Applications</p><p style={S.price}>{applications.length}</p></div>
        <div style={S.priceCard}><p style={S.p}>Pending</p><p style={S.price}>{applications.filter(a => a.status === 'pending').length}</p></div>
        <div style={S.priceCard}><p style={S.p}>Approved</p><p style={S.price}>{applications.filter(a => a.status === 'approved').length}</p></div>
      </div>
      <h2 style={S.h2}>Lister applications</h2>
      {loading && <div style={S.card}>Loading applications…</div>}
      {error && <div style={S.card}><p style={S.p}>Could not load applications: {error}</p></div>}
      {!loading && !error && applications.length === 0 && <div style={S.card}><p style={S.p}>No applications found.</p></div>}
      {applications.map(a => <article key={a.id} style={S.card}>
        <strong style={{ color: '#d4af37' }}>{a.display_name}</strong>
        <p style={S.p}>{a.city} • {a.contact_email}</p>
        <p style={S.p}>Status: {a.status} • Identity: {a.identity_verification_status} • Age: {a.age_verification_status}</p>
        <small style={{ color: '#777' }}>{a.submitted_at ? new Date(a.submitted_at).toLocaleString('en-ZA') : ''}</small>
      </article>)}
    </div>
  )
}

function AccessDenied() {
  return <div style={S.section}><h1 style={S.h1}>Access restricted</h1><div style={S.card}><p style={S.p}>This page requires the matching verified account permissions. The master preview changes the interface only; it never bypasses database security.</p></div></div>
}

function ComingSoonPage({ title }) {
  return (
 <div style={S.section}>
 <h1 style={S.h1}>{title}</h1>
 <div style={S.comingSoon}>
 <h2 style={S.h2}>COMING SOON</h2>
 <p style={S.p}>This section is under development. No payment actions are available.</p>
 </div>
 </div>
  )
}

/* ───── Root App ───── */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<AuthPages />} />
        <Route path="/*" element={<AppShell />} />
      </Routes>
    </BrowserRouter>
  )
}
