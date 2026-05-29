import { Link } from 'react-router-dom'
import './Projects.css'

const TAGS = ['LLM Security', 'Prompt Injection', 'Hex Encoding', 'AI Safety', 'Detection']

// Simulated "other" projects for the grid context in the screenshot
const OTHER_PROJECTS = [
  {
    id: 'hexguard',
    category: 'RESEARCH',
    year: '2025',
    badge: 'Published',
    title: 'HEX PROMPT INJECTION',
    subtitle: 'AI Security Research Paper',
    desc: 'Developed a 4-stage framework analyzing LLM vulnerability to multi-layer hexadecimal encoding, achieving up to 99%+ attack success rates. Designed a dual-channel detection system (semantic + structural) with 97.94% accuracy. Evaluated medical VLM risks with 40–81% attack success.',
    tags: ['LLM Security', 'Prompt Injection', 'Hex Encoding', 'AI Safety', 'Detection'],
    link: '/research',
    linkLabel: 'Read Paper',
    color: 'green',
    stats: [
      { val: '99%+', lbl: 'Attack Success' },
      { val: '97.94%', lbl: 'Detection' },
      { val: '7', lbl: 'LLMs Tested' },
      { val: '15', lbl: 'Patterns' },
    ],
    featured: true,
  },
]

export default function Projects() {
  return (
    <div className="projects-page">
      {/* ── Header ────────────────────────────────────────────── */}
      <header className="projects-header">
        <div className="container">
          <div className="projects-header-inner">
            <p className="section-label">Portfolio</p>
            <h1 className="projects-title">PROJECTS</h1>
            <p className="projects-subtitle">
              Research, experiments, and tools in AI security and adversarial machine learning.
            </p>
          </div>
        </div>
      </header>

      {/* ── Featured Research Card ─────────────────────────────── */}
      <section className="featured-section" aria-labelledby="featured-title">
        <div className="container">
          <p className="section-label">Featured Research</p>

          <article className="featured-card" aria-labelledby="featured-title">
            {/* Left panel — metadata */}
            <div className="featured-left">
              <div className="featured-meta">
                <span className="card-category mono">{OTHER_PROJECTS[0].category}</span>
                <span className="card-year mono">{OTHER_PROJECTS[0].year}</span>
              </div>

              <span className="badge badge-green">● {OTHER_PROJECTS[0].badge}</span>

              <h2 id="featured-title" className="featured-title">{OTHER_PROJECTS[0].title}</h2>
              <p className="featured-subtitle">{OTHER_PROJECTS[0].subtitle}</p>

              <p className="featured-desc">{OTHER_PROJECTS[0].desc}</p>

              <div className="featured-tags">
                {OTHER_PROJECTS[0].tags.map(t => (
                  <span key={t} className="badge badge-muted">{t}</span>
                ))}
              </div>

              <div className="featured-actions">
                <Link to={OTHER_PROJECTS[0].link} id="btn-project-read-paper" className="btn btn-secondary">
                  ◎ {OTHER_PROJECTS[0].linkLabel}
                </Link>
                <Link to="/lab" id="btn-project-open-lab" className="btn btn-cyan">
                  ⚡ Open Lab
                </Link>
              </div>
            </div>

            {/* Right panel — stats */}
            <div className="featured-right">
              {/* Paper preview mockup */}
              <div className="paper-preview" aria-hidden="true">
                <div className="preview-header">
                  <div className="preview-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="mono preview-label">research-paper.pdf</span>
                </div>
                <div className="preview-body">
                  <div className="preview-line preview-line--title" />
                  <div className="preview-line preview-line--subtitle" />
                  <div className="preview-spacer" />
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="preview-line" style={{ width: `${75 + Math.sin(i) * 20}%` }} />
                  ))}
                  <div className="preview-spacer" />
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="preview-line" style={{ width: `${60 + Math.cos(i) * 25}%` }} />
                  ))}
                </div>
                <div className="preview-footer mono">PDF · 2025</div>
              </div>

              {/* Stats grid */}
              <div className="featured-stats-grid">
                {OTHER_PROJECTS[0].stats.map(s => (
                  <div key={s.lbl} className="featured-stat">
                    <span className="featured-stat-val mono text-green">{s.val}</span>
                    <span className="featured-stat-lbl">{s.lbl}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ── Project Grid (additional context cards) ────────────── */}
      <section className="projects-grid-section" aria-label="Project details">
        <div className="container">
          <p className="section-label">Research Details</p>

          <div className="details-grid">
            {/* Methodology card */}
            <div className="detail-card card">
              <div className="detail-card-icon" style={{ color: 'var(--accent-green)' }}>⬡</div>
              <h3>Attack Framework</h3>
              <p className="detail-desc">
                4-stage formal construction: plaintext → hex → hex+base64 → semantic (homoglyph).
                Each stage tested against real regex filter benchmarks.
              </p>
              <div className="detail-code-snippet code-block">
                {`E_multi(P) = base64(hex(P))\n→ Bypasses ${'>'}95% of regex filters`}
              </div>
            </div>

            {/* Detection card */}
            <div className="detail-card card">
              <div className="detail-card-icon" style={{ color: 'var(--accent-cyan)' }}>◈</div>
              <h3>Dual-Channel Detection</h3>
              <p className="detail-desc">
                Fuses Shannon entropy analysis with semantic embeddings to achieve state-of-the-art
                97.94% detection accuracy, outperforming PromptShield by 10.73 points.
              </p>
              <div className="detection-comparison">
                {[
                  { name: 'Dual-Channel (Ours)', acc: 97.94, color: 'green' },
                  { name: 'PromptShield', acc: 87.21, color: 'cyan' },
                  { name: 'Regex', acc: 41.80, color: 'red' },
                ].map(d => (
                  <div key={d.name} className="mini-bar-row">
                    <span className="mini-bar-name mono">{d.name}</span>
                    <div className="mini-bar-track">
                      <div className={`mini-bar-fill mini-bar-fill--${d.color}`} style={{ width: `${d.acc}%` }} />
                    </div>
                    <span className={`mono text-${d.color}`} style={{ fontSize: '11px', width: '44px', textAlign: 'right' }}>
                      {d.acc}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Medical VLM card */}
            <div className="detail-card card">
              <div className="detail-card-icon" style={{ color: 'var(--accent-red)' }}>⚕</div>
              <h3>Medical VLM Risks</h3>
              <p className="detail-desc">
                First study to evaluate hexadecimal injection attacks on medical AI systems,
                exposing 40–81% attack success in diagnostic manipulation scenarios.
              </p>
              <div className="risk-range">
                <span className="risk-low mono">40%</span>
                <div className="risk-bar-track">
                  <div className="risk-bar-fill" />
                </div>
                <span className="risk-high mono text-red">81%</span>
              </div>
              <p className="risk-note">Attack success rate range across medical VLM deployments</p>
            </div>

            {/* Defence card */}
            <div className="detail-card card">
              <div className="detail-card-icon" style={{ color: '#a78bfa' }}>⛨</div>
              <h3>Defence Hierarchy</h3>
              <p className="detail-desc">
                Cryptographic signing eliminates 99.9% of attacks. SecAlign adversarial training
                provides 98.1% reduction — both far outperform rule-based approaches.
              </p>
              <div className="defence-hierarchy">
                {[
                  { name: 'Crypto Signing', pct: 99.9 },
                  { name: 'SecAlign', pct: 98.1 },
                  { name: 'Sanitization', pct: 45 },
                  { name: 'Regex Filters', pct: 32 },
                ].map((d, i) => (
                  <div key={d.name} className="hierarchy-item">
                    <span className="hierarchy-rank mono" style={{ color: i < 2 ? 'var(--accent-green)' : 'var(--text-muted)' }}>
                      #{i + 1}
                    </span>
                    <span className="hierarchy-name">{d.name}</span>
                    <span className={`mono hierarchy-pct ${i < 2 ? 'text-green' : 'text-muted'}`}>
                      {d.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="projects-cta" aria-label="Explore the research">
        <div className="container">
          <div className="cta-banner card" style={{ background: 'linear-gradient(135deg, rgba(0,255,136,0.04), rgba(124,58,237,0.04))' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>Dive Deeper</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                Read the full paper or try the interactive lab tools.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
              <Link to="/research" id="btn-projects-cta-research" className="btn btn-primary">▸ Full Paper</Link>
              <Link to="/lab" id="btn-projects-cta-lab" className="btn btn-secondary">⚡ Open Lab</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
