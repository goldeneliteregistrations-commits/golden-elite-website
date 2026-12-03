import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <main className="ge-home ge-gateway">
      <header className="ge-nav ge-gateway-nav">
        <a className="ge-brand" href="#top" aria-label="Golden Elite home">
          <span className="ge-brand-mark">GE</span>
          <span>GOLDEN <b>ELITE</b></span>
        </a>
        <span className="ge-nav-note">SOUTH AFRICA</span>
      </header>

      <section className="ge-gateway-hero" id="top">
        <div className="ge-gateway-glow" />
        <p className="ge-eyebrow">PRIVATE • PREMIUM • EXCLUSIVE</p>
        <h1>Welcome to<br /><em>GOLDEN ELITE.</em></h1>
        <p className="ge-gateway-lead">Your private space for discovery, connection and exclusive experiences.</p>

        <div className="ge-login-options">
          <Link className="ge-login-card" to="/login?role=member">
            <span className="ge-login-kicker">01 / MEMBER ACCESS</span>
            <strong>Member Login</strong>
            <span className="ge-login-description">Enter your membership and discover the Elite experience.</span>
            <span className="ge-login-action">CONTINUE <b>→</b></span>
          </Link>
          <Link className="ge-login-card" to="/login?role=lister">
            <span className="ge-login-kicker">02 / PROFESSIONAL ACCESS</span>
            <strong>Elite Lister Login</strong>
            <span className="ge-login-description">Access your profile, content and Lister workspace.</span>
            <span className="ge-login-action">CONTINUE <b>→</b></span>
          </Link>
        </div>

        <p className="ge-gateway-note">18+ only · Respect, consent and privacy are essential.</p>
      </section>

      <footer className="ge-gateway-footer">
        <span>GOLDEN ELITE</span>
        <span>PRIVATE • PREMIUM • EXCLUSIVE</span>
        <span>© {new Date().getFullYear()} GOLDEN ELITE</span>
      </footer>
    </main>
  )
}
