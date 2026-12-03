import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { supabase } from './lib/supabase'
import HomePage from './HomePage.jsx'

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
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleAuth(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      } else {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        setError('Check your email for the confirmation link.')
      }
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }

  return (
    <div style={{ ...S.page, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ ...S.card, width: 380, maxWidth: '90vw' }}>
        <h1 style={{ ...S.h1, textAlign: 'center', marginBottom: '1.5rem' }}>GOLDEN ELITE</h1>
        <button style={{ ...S.btnOut, width: '100%', marginBottom: '1rem' }} onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
          {mode === 'login' ? 'Create an account' : 'Already have an account? Sign in'}
        </button>
        <form onSubmit={handleAuth}>
          <input style={S.input} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input style={S.input} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button style={{ ...S.btn, width: '100%' }} disabled={loading}>{loading ? 'Loading...' : mode === 'login' ? 'Sign In' : 'Sign Up'}</button>
        </form>
        {error && <p style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '1rem', textAlign: 'center' }}>{error}</p>}
      </div>
    </div>
  )
}

/* ───── Protected Shell ───── */
function AppShell() {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState('member')  // member | lister | admin
  const [adminMode, setAdminMode] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) { setUser(session.user) } else { navigate('/login') }
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_ev, s) => {
      if (s?.user) { setUser(s.user) } else { navigate('/login') }
    })
    return () => subscription.unsubscribe()
  }, [navigate])

  useEffect(() => {
    if (!user) return
    ;(async () => {
      try {
        const { data } = await supabase.from('admin_users').select('active').eq('user_id', user.id).maybeSingle()
        setRole(data?.active ? 'admin' : 'member')
      } catch { setRole('member') }
    })()
  }, [user])

  function handleSignOut() {
    supabase.auth.signOut().then(() => navigate('/login'))
  }

  const showAdmin = role === 'admin' || adminMode

  const navItems = [
    { path: '/feed', label: 'Elite Feed' },
    { path: '/discover', label: 'Discover Listers' },
    { path: '/member', label: 'Member Dashboard' },
    ...(role === 'admin' || adminMode ? [{ path: '/admin', label: 'Admin Dashboard' }] : []),
  ]

  return (
    <div style={S.page}>
      <header style={S.hdr}>
        <Link to="/feed" style={S.logo}>GOLDEN ELITE</Link>
        <nav style={S.nav}>
          {navItems.map(n => (
            <Link key={n.path} to={n.path} style={{ ...S.navLink, ...(location.pathname === n.path ? { color: '#d4af37' } : {}) }}>{n.label}</Link>
          ))}
          {showAdmin && role !== 'admin' && (
            <button style={S.adminToggle} onClick={() => setAdminMode(!adminMode)}>
              {adminMode ? 'Leave Preview' : 'Admin Preview'}
            </button>
          )}
          <span style={{ ...S.roleBadge, marginRight: '0.5rem' }}>{role === 'admin' ? 'Admin' : role === 'lister' ? 'Lister' : 'Member'}</span>
          <button style={S.btnOut} onClick={handleSignOut}>Sign Out</button>
        </nav>
      </header>
      <Routes>
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/lister/:id" element={<ListerProfilePage />} />
        <Route path="/member" element={<MemberDashboard />} />
        <Route path="/lister" element={<ListerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/red-door" element={<ComingSoonPage title="Red Door Room" />} />
        <Route path="*" element={<Navigate to="/feed" />} />
      </Routes>
      <footer style={S.footer}>&copy; {new Date().getFullYear()} GOLDEN ELITE — Private Platform</footer>
    </div>
  )
}

/* ───── Pages ───── */
function FeedPage() {
  return (
    <div style={S.section}>
      <h1 style={S.h1}>Elite Feed</h1>
      <div style={S.card}>
        <p style={S.p}>Welcome to your Elite Feed. Browse exclusive content and connect with the community.</p>
        <p style={{ ...S.p, marginTop: '0.5rem', fontStyle: 'italic' }}>No content available yet.</p>
      </div>
      <div style={S.comingSoon}>
        <h2 style={S.h2}>Red Door Room</h2>
        <p style={{ color: '#666' }}>COMING SOON</p>
        <p style={S.p}>A premium experience is on its way. Stay tuned.</p>
      </div>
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
        <h2 style={S.h2}>Membership Prices</h2>
        <div style={S.grid}>
          <div style={S.priceCard}><p style={{ color: '#888', fontSize: '0.8rem' }}>Daily</p><p style={S.price}>R39</p></div>
          <div style={S.priceCard}><p style={{ color: '#888', fontSize: '0.8rem' }}>Weekly</p><p style={S.price}>R99</p></div>
          <div style={S.priceCard}><p style={{ color: '#888', fontSize: '0.8rem' }}>Monthly</p><p style={S.price}>R159</p></div>
          <div style={S.priceCard}><p style={{ color: '#888', fontSize: '0.8rem' }}>Yearly</p><p style={S.price}>R1,359</p></div>
        </div>
      </div>
    </div>
  )
}

function ListerDashboard() {
  return (
 <div style={S.section}>
 <h1 style={S.h1}>Lister Dashboard</h1>
 <div style={S.card}>
 <h2 style={S.h2}>Lister Fee Information (Display Only)</h2>
 <div style={S.grid}>
 <div style={S.priceCard}><p style={{ color: '#888', fontSize: '0.8rem' }}>Content-only</p><p style={S.price}>Free</p><p style={{ color: '#666', fontSize: '0.75rem' }}>Content-only free</p></div>
 <div style={S.priceCard}><p style={{ color: '#888', fontSize: '0.8rem' }}>Service Lister</p><p style={S.price}>R200/mo</p><p style={{ color: '#666', fontSize: '0.75rem' }}>First month free</p></div>
 <div style={S.priceCard}><p style={{ color: '#888', fontSize: '0.8rem' }}>Services + Content</p><p style={S.price}>R200/mo</p></div>
 </div>
 </div>
 </div>
  )
}

function AdminDashboard() {
  return (
 <div style={S.section}>
 <h1 style={S.h1}>Admin Dashboard</h1>
 <div style={S.card}>
 <p style={S.p}>Admin controls panel. User management and platform settings will appear here.</p>
 <p style={{ ...S.p, fontStyle: 'italic', marginTop: '0.5rem' }}>No data available yet.</p>
 </div>
 </div>
  )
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
