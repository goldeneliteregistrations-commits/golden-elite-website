import { Link } from 'react-router-dom'

const features = [
  ['Discover', 'Explore approved Elite Listers and the services they offer.'],
  ['Connect', 'Keep enquiries and conversations within the platform.'],
  ['Exclusive content', 'Follow the Elite Feed and access premium posts from Listers.'],
]

export default function HomePage() {
  return (
    <main className="ge-home">
      <header className="ge-nav">
        <a className="ge-brand" href="#top" aria-label="Golden Elite home">
          <span className="ge-brand-mark">GE</span>
          <span>GOLDEN <b>ELITE</b></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#experience">The experience</a>
          <a href="#membership">Membership</a>
          <a href="#listers">Elite Listers</a>
        </nav>
        <Link className="ge-nav-login" to="/login">Sign in</Link>
      </header>

      <section className="ge-hero" id="top">
        <div className="ge-hero-glow" />
        <div className="ge-hero-copy">
          <p className="ge-eyebrow">PRIVATE • PREMIUM • EXCLUSIVE</p>
          <h1>A more <em>exclusive</em><br />way to connect.</h1>
          <p className="ge-lead">Discover a private platform bringing members and verified Elite Listers together through experiences, services and premium content.</p>
          <div className="ge-actions">
            <Link className="ge-button ge-button-gold" to="/login">Enter GOLDEN ELITE</Link>
            <a className="ge-button ge-button-outline" href="#experience">Discover the platform</a>
          </div>
          <p className="ge-note">For adults aged 18 and over. Applications and listings are subject to verification and approval.</p>
        </div>
        <div className="ge-hero-panel" aria-label="GOLDEN ELITE brand statement">
          <div className="ge-panel-line" />
          <span className="ge-panel-small">THE GOLD STANDARD</span>
          <span className="ge-panel-title">PRIVATE<br /><strong>BY DESIGN.</strong></span>
          <span className="ge-panel-foot">SOUTH AFRICA</span>
        </div>
      </section>

      <section className="ge-section" id="experience">
        <div className="ge-section-heading">
          <p className="ge-eyebrow">THE EXPERIENCE</p>
          <h2>One private space.<br /><em>More ways to connect.</em></h2>
          <p className="ge-muted">A considered experience designed around discovery, privacy and choice.</p>
        </div>
        <div className="ge-feature-grid">
          {features.map(([title, description], index) => (
            <article className="ge-feature" key={title}>
              <span className="ge-feature-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ge-membership" id="membership">
        <div>
          <p className="ge-eyebrow">MEMBER ACCESS</p>
          <h2>Choose your<br /><em>membership.</em></h2>
          <p className="ge-muted">Membership gives access to the member experience, Elite Lister discovery and the platform feed. Payment activation will follow before public launch.</p>
        </div>
        <div className="ge-price-grid">
          <article><span>DAILY</span><strong>R39</strong><small>Short-term access</small></article>
          <article><span>WEEKLY</span><strong>R99</strong><small>One week of access</small></article>
          <article className="ge-price-featured"><span>MONTHLY</span><strong>R159</strong><small>Our monthly option</small></article>
        </div>
      </section>

      <section className="ge-listers" id="listers">
        <p className="ge-eyebrow">FOR ELITE LISTERS</p>
        <h2>Your profile.<br /><em>Your opportunity.</em></h2>
        <p className="ge-muted">Build a professional listing, present your services or content, and manage your presence through your own dashboard. Every application is reviewed and verified before publication.</p>
        <div className="ge-lister-detail">
          <div><strong>2 months</strong><span>introductory period</span></div>
          <div className="ge-detail-divider" />
          <div><strong>R200 / month</strong><span>thereafter</span></div>
        </div>
        <p className="ge-note">Listing terms and eligibility apply. Only consenting adults and lawful content are permitted.</p>
        <Link className="ge-button ge-button-outline" to="/login">Access your account</Link>
      </section>

      <section className="ge-red-door">
        <p className="ge-eyebrow">A PRIVATE EXPERIENCE BEYOND</p>
        <h2>THE RED DOOR ROOM</h2>
        <span className="ge-coming">VVIP • COMING SOON</span>
        <p>A more exclusive experience is being prepared.</p>
      </section>

      <footer className="ge-footer">
        <a className="ge-brand" href="#top"><span className="ge-brand-mark">GE</span><span>GOLDEN <b>ELITE</b></span></a>
        <span>Private • Premium • Exclusive</span>
        <span>© {new Date().getFullYear()} GOLDEN ELITE. All rights reserved.</span>
        <small>18+ only. Respect, consent, privacy and lawful participation are required.</small>
      </footer>
    </main>
  )
}
