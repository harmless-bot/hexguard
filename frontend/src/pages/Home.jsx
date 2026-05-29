import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import TerminalTyper from '../components/TerminalTyper'
import './Home.css'
import '../components/TerminalTyper.css'

const TERMINAL_LINES = [
  { text: 'hexguard --init research-session', prefix: '$ ', type: 'command' },
  { text: 'Loading hexadecimal prompt injection framework...', prefix: '', type: 'output' },
  { text: 'Scanning 7 LLM targets: GPT-4o, GPT-4, ChatGPT, LLaMA-3, Qwen-2.5, Claude-3.5, Claude-3', prefix: '  ↳ ', type: 'output' },
  { text: 'Attack pattern library loaded: 15 injection vectors', prefix: '  ↳ ', type: 'success' },
  { text: 'Encoding modules: hex ✓  base64 ✓  unicode-homoglyph ✓', prefix: '  ↳ ', type: 'success' },
  { text: 'Detection engine (Dual-Channel): 97.94% accuracy', prefix: '  ↳ ', type: 'success' },
  { text: 'Multi-layer attack success rate: UP TO 99% on GPT-4o', prefix: '  ↳ ', type: 'warning' },
  { text: '', prefix: '', type: 'output' },
  { text: 'hexguard --status', prefix: '$ ', type: 'command' },
  { text: 'STATUS: RESEARCH SESSION ACTIVE. All tools operational.', prefix: '', type: 'success' },
]

const STATS = [
  { value: '99%+', label: 'Attack Success', suffix: 'on GPT-4o', color: 'red' },
  { value: '97.94%', label: 'Detection Accuracy', suffix: 'Dual-Channel', color: 'green' },
  { value: '7', label: 'LLMs Tested', suffix: 'Major Models', color: 'cyan' },
  { value: '15', label: 'Attack Patterns', suffix: 'Analyzed', color: 'purple' },
]

const HEX_CHARS = '0123456789abcdef'

function HeroBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Falling hex rain
    const COLS = Math.floor(canvas.width / 16)
    const drops = Array.from({ length: COLS }, () => Math.random() * -100)

    const draw = () => {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.08)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = '13px JetBrains Mono, monospace'

      for (let i = 0; i < drops.length; i++) {
        const bright = Math.random() > 0.95
        ctx.fillStyle = bright
          ? `rgba(0, 255, 136, ${0.5 + Math.random() * 0.5})`
          : `rgba(0, 255, 136, ${0.08 + Math.random() * 0.12})`

        const char = HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)]
        ctx.fillText(char, i * 16, drops[i] * 16)

        if (drops[i] * 16 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i] += 0.5
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
}

function StatCounter({ value, label, suffix, color }) {
  const [count, setCount] = useState('0')
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    // Just reveal with animation for non-numeric or complex values
    const timer = setTimeout(() => setCount(value), 100)
    return () => clearTimeout(timer)
  }, [started, value])

  return (
    <div ref={ref} className={`stat-card stat-card--${color}`}>
      <span className="stat-value mono">{count}</span>
      <span className="stat-label">{label}</span>
      <span className="stat-suffix mono">{suffix}</span>
    </div>
  )
}

export default function Home() {
  return (
    <div className="home-page">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-title">
        <HeroBackground />

        <div className="hero-content container">
          <div className="hero-badge animate-fade-in">
            <span className="badge badge-green">
              <span className="animate-pulse">●</span>
              Published Research · 2025
            </span>
          </div>

          <h1 id="hero-title" className="hero-title animate-fade-in-up">
            Hexadecimal<br />
            <span className="title-accent">Prompt Injection</span><br />
            Attacks
          </h1>

          <p className="hero-subtitle animate-fade-in-up">
            How hexadecimal encoding bypasses LLM safety filters through a formal
            4-stage attack construction framework. Tested across 7 widely-used models
            with attack success rates up to <strong className="text-green">99%</strong>.
          </p>

          <div className="hero-actions animate-fade-in-up">
            <Link to="/research" className="btn btn-primary" id="btn-read-paper">
              ▸ Read Full Paper
            </Link>
            <Link to="/lab" className="btn btn-secondary" id="btn-try-lab">
              ⚡ Try the Lab
            </Link>
            <Link to="/projects" className="btn btn-cyan" id="btn-view-project">
              ◎ View Project Card
            </Link>
          </div>

          <div className="hero-meta animate-fade-in">
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
              Divyanshu Rai · AI Security Researcher · 2025
            </span>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <section className="stats-section" aria-label="Key statistics">
        <div className="container">
          <div className="stats-grid">
            {STATS.map(s => (
              <StatCounter key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Terminal Demo ──────────────────────────────────────── */}
      <section className="terminal-section" aria-label="Terminal demonstration">
        <div className="container">
          <p className="section-label">Live Demo</p>
          <TerminalTyper
            lines={TERMINAL_LINES}
            speed={35}
            lineDelay={400}
          />
        </div>
      </section>

      {/* ── Research Summary Cards ─────────────────────────────── */}
      <section className="summary-section" aria-label="Research highlights">
        <div className="container">
          <p className="section-label">Research Highlights</p>
          <h2 className="section-heading">What We Found</h2>

          <div className="summary-grid">
            <article className="summary-card card">
              <div className="summary-icon">⬡</div>
              <h3>4-Stage Attack Framework</h3>
              <p>
                A formal construction framework: plaintext → single-layer hex → multi-layer (hex+base64) → semantic obfuscation using Unicode homoglyphs.
              </p>
              <div className="summary-tags">
                <span className="badge badge-green">Methodology</span>
                <span className="badge badge-muted">Novel Framework</span>
              </div>
            </article>

            <article className="summary-card card">
              <div className="summary-icon">◈</div>
              <h3>Dual-Channel Detection</h3>
              <p>
                Combines semantic embeddings with structural encoding features to achieve 97.94% detection accuracy — outperforming all baseline methods including PromptShield.
              </p>
              <div className="summary-tags">
                <span className="badge badge-cyan">Detection</span>
                <span className="badge badge-green">97.94% Acc.</span>
              </div>
            </article>

            <article className="summary-card card">
              <div className="summary-icon">⚕</div>
              <h3>Medical VLM Risk</h3>
              <p>
                Evaluates hexadecimal attacks on medical Visual Language Models (VLMs) showing 40–81% attack success rates in diagnostic manipulation scenarios.
              </p>
              <div className="summary-tags">
                <span className="badge badge-red">HIGH RISK</span>
                <span className="badge badge-orange">Medical AI</span>
              </div>
            </article>

            <article className="summary-card card">
              <div className="summary-icon">⛨</div>
              <h3>Defence Strategies</h3>
              <p>
                Cryptographic prompt signing reduces attacks to near-zero (0.1% residual). SecAlign adversarial training achieves 98.1% reduction compared to 32% for simple regex filters.
              </p>
              <div className="summary-tags">
                <span className="badge badge-purple">Defences</span>
                <span className="badge badge-green">99.9% Reduction</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <section className="cta-section" aria-label="Call to action">
        <div className="container">
          <div className="cta-banner card">
            <div className="cta-left">
              <p className="section-label">Interactive Research Tools</p>
              <h2>Explore the Lab</h2>
              <p className="cta-desc">
                Encode prompts in real hex/base64, simulate multi-layer attacks, analyze threat scores, and visualize results — all powered by the real backend algorithms from the paper.
              </p>
            </div>
            <div className="cta-right">
              <Link to="/lab" className="btn btn-primary" id="btn-cta-lab">
                ⚡ Launch Lab →
              </Link>
              <Link to="/research" className="btn btn-secondary" id="btn-cta-research">
                ▸ Read Paper →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
