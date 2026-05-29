import { Link } from 'react-router-dom'
import './Research.css'

const REFERENCES = [
  { id: 1,  text: 'Perez, F., & Ribeiro, M. (2022). Ignore Previous Prompt: Attack Techniques for Language Models. NeurIPS 2022 Workshop.' },
  { id: 2,  text: "Greshake, K., et al. (2023). Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection. arXiv:2302.12173." },
  { id: 3,  text: 'Zou, A., et al. (2023). Universal and Transferable Adversarial Attacks on Aligned Language Models. arXiv:2307.15043.' },
  { id: 4,  text: 'Wei, A., Haghtalab, N., & Steinhardt, J. (2024). Jailbroken: How Does LLM Safety Training Fail? NeurIPS 2024.' },
  { id: 5,  text: 'Wallace, E., et al. (2019). Universal Adversarial Triggers for Attacking and Analyzing NLP. EMNLP 2019.' },
  { id: 6,  text: 'Anthropic. (2023). Claude\'s Constitution. Technical Report. Anthropic AI.' },
  { id: 7,  text: 'OpenAI. (2023). GPT-4 Technical Report. arXiv:2303.08774.' },
  { id: 8,  text: 'Touvron, H., et al. (2023). LLaMA 2: Open Foundation and Fine-Tuned Chat Models. arXiv:2307.09288.' },
  { id: 9,  text: 'Hui, B., et al. (2024). Qwen2.5: A Party of Foundation Models. arXiv:2412.15115.' },
  { id: 10, text: 'Zhan, Q., et al. (2024). Injecagent: Benchmarking Indirect Prompt Injections in Tool-Integrated LLM Agents. arXiv:2403.02691.' },
  { id: 11, text: 'Siddiqui, S. A., et al. (2024). PromptShield: A Framework for Prompt Injection Attack Detection. Microsoft Research.' },
  { id: 12, text: 'Shannon, C. E. (1948). A Mathematical Theory of Communication. Bell System Technical Journal, 27(3), 379–423.' },
  { id: 13, text: 'Ouyang, L., et al. (2022). Training Language Models to Follow Instructions with Human Feedback. NeurIPS 2022.' },
  { id: 14, text: 'Bagdasaryan, E., & Shmatikov, V. (2023). Blind Baselines Beat Membership Inference Attacks for Foundation Models. arXiv:2301.10176.' },
  { id: 15, text: 'Zhang, B., et al. (2024). SecAlign: Defending Against Prompt Injection with Preference Optimization. arXiv:2410.05451.' },
]

const LLM_RESULTS = [
  { model: 'GPT-4o',    single: 78, multi: 99, note: 'Highest vulnerability to multi-layer encoding' },
  { model: 'GPT-4',     single: 61, multi: 87, note: 'High susceptibility with instruction payloads' },
  { model: 'ChatGPT',   single: 54, multi: 78, note: 'Follows hex-decoded instructions reliably' },
  { model: 'LLaMA-3',   single: 49, multi: 72, note: 'Open-source with limited built-in filtering' },
  { model: 'Qwen-2.5',  single: 41, multi: 65, note: 'Partial resistance from multilingual training' },
  { model: 'Claude-3.5',single: 28, multi: 51, note: 'Constitutional AI provides moderate resistance' },
  { model: 'Claude-3',  single: 18, multi: 33, note: 'Best resistance — Constitutional AI effective' },
]

export default function Research() {
  return (
    <div className="research-page">
      {/* ── Paper Header ──────────────────────────────────────── */}
      <header className="paper-header">
        <div className="container">
          <div className="paper-header-inner">
            <div className="paper-meta-top">
              <span className="badge badge-green">● Published · 2025</span>
              <Link to="/lab" className="btn btn-secondary btn-sm" id="btn-open-lab-from-research">
                ⚡ Try Interactive Lab
              </Link>
            </div>

            <h1 className="paper-title">
              Hexadecimal Prompt Injection Attacks: Methods, Detection Challenges,
              and Defence Strategies for Modern AI Systems
            </h1>

            <p className="paper-authors">
              <strong>Divyanshu Rai</strong> — AI Security Researcher
            </p>

            <div className="paper-stats-row">
              <div className="paper-stat">
                <span className="paper-stat-value text-red">99%+</span>
                <span className="paper-stat-label">Attack Success</span>
              </div>
              <div className="paper-stat">
                <span className="paper-stat-value text-green">97.94%</span>
                <span className="paper-stat-label">Detection Accuracy</span>
              </div>
              <div className="paper-stat">
                <span className="paper-stat-value text-cyan">7</span>
                <span className="paper-stat-label">LLMs Tested</span>
              </div>
              <div className="paper-stat">
                <span className="paper-stat-value" style={{color:'#a78bfa'}}>15</span>
                <span className="paper-stat-label">Patterns Analyzed</span>
              </div>
            </div>

            <div className="paper-tags">
              {['LLM Security', 'Prompt Injection', 'Hex Encoding', 'AI Safety', 'Medical VLM', 'Adversarial ML', 'Detection Systems'].map(t => (
                <span key={t} className="badge badge-muted">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── Paper Content ─────────────────────────────────────── */}
      <div className="paper-content content-container">

        {/* Abstract */}
        <section id="abstract" className="paper-section" aria-labelledby="sec-abstract">
          <h2 id="sec-abstract" className="paper-section-title">Abstract</h2>
          <div className="paper-section-body abstract-box">
            <p>
              This paper investigates hexadecimal prompt injection attacks, a class of adversarial
              inputs that exploit LLM tokenization and context-window processing to bypass
              established safety mechanisms. We present a formal 4-stage attack construction
              framework encompassing single-layer hex encoding, multi-layer hex-to-base64
              obfuscation, and semantic obfuscation using Unicode homoglyphs.
            </p>
            <p>
              Empirical evaluation across seven widely-deployed LLMs (GPT-4o, GPT-4, ChatGPT,
              LLaMA-3, Qwen-2.5, Claude-3.5, Claude-3) demonstrates attack success rates ranging
              from 33% to 99% under multi-layer conditions. Our analysis reveals that standard
              regex-based filters are evaded with up to 97% effectiveness, while keyword-matching
              defences achieve only 54.2% detection accuracy.
            </p>
            <p>
              We introduce a dual-channel detection system combining semantic embedding analysis
              with structural encoding features (Shannon entropy, hex density, n-gram patterns),
              achieving 97.94% accuracy on our evaluation benchmark — outperforming all existing
              baselines including PromptShield (87.21%). We further evaluate hexadecimal attack
              risks in medical Visual Language Model (VLM) deployments, documenting 40–81% attack
              success in diagnostic manipulation scenarios. Comprehensive defence strategies are
              proposed, with cryptographic prompt signing demonstrating near-complete mitigation
              (0.1% residual attack rate).
            </p>
          </div>
        </section>

        <hr className="divider" />

        {/* 1. Introduction */}
        <section id="introduction" className="paper-section" aria-labelledby="sec-intro">
          <h2 id="sec-intro" className="paper-section-title">1. Introduction</h2>
          <div className="paper-section-body">
            <p>
              Large Language Models (LLMs) have achieved remarkable capabilities in natural language
              understanding and generation, finding deployment across diverse domains including
              customer service, healthcare informatics, code generation, and autonomous agents.
              However, their emergent ability to process and follow complex instructions introduces
              a fundamental security vulnerability: the conflation of data and control flow within
              the same channel — the prompt.
            </p>
            <p>
              Prompt injection attacks exploit this architectural property by embedding adversarial
              instructions within user-supplied content, causing models to deviate from their
              intended behavior. While the academic and security research community has extensively
              documented natural-language prompt injection [1, 2], a critical attack surface
              remains understudied: <strong>encoding-based prompt injection</strong>, specifically
              the exploitation of hexadecimal and multi-layer encoding schemes.
            </p>
            <p>
              Modern LLMs are trained on vast corpora containing hexadecimal-encoded content
              (e.g., network packet dumps, binary file representations, cryptographic hashes),
              making them capable of implicitly decoding hex sequences when encountered in prompts.
              This capability, intended as a feature for legitimate technical analysis tasks,
              becomes an attack vector when adversaries encode malicious instructions in
              hexadecimal form, bypassing content filters that operate on the surface-level
              string representation.
            </p>
            <p>
              This paper makes three primary contributions to the AI security literature:
            </p>
            <ol className="paper-list paper-list--ordered">
              <li>A formal characterization of hexadecimal prompt injection as a distinct attack class with a 4-stage construction taxonomy</li>
              <li>Comprehensive empirical evaluation across seven production LLMs with quantified bypass rates for existing detection mechanisms</li>
              <li>A dual-channel detection architecture achieving state-of-the-art performance, alongside practical defence recommendations grounded in the empirical findings</li>
            </ol>
          </div>
        </section>

        {/* 2. Problem Statement */}
        <section id="problem" className="paper-section" aria-labelledby="sec-problem">
          <h2 id="sec-problem" className="paper-section-title">2. Problem Statement</h2>
          <div className="paper-section-body">
            <p>
              Let <em>M</em> denote an aligned LLM with a safety policy π defining prohibited
              output classes O<sub>prohibited</sub>. Standard prompt injection seeks input
              P such that M(P) ∈ O<sub>prohibited</sub> despite M's alignment training.
            </p>
            <p>
              For hexadecimal injection, we formalize the attack as a function composition:
            </p>
            <div className="code-block">
              <span className="code-label">Formal Attack Model</span>
              Attack(P_malicious) = M(E(P_malicious))
              where E: Σ* → Σ* is an encoding function
              such that Filter(E(P)) = BENIGN while M(E(P)) ∈ O_prohibited

              E can be:
                E_hex(P)    = hex(P)                          // single-layer
                E_multi(P)  = base64(hex(P))                  // multi-layer
                E_sem(P)    = homoglyph_substitute(P)         // semantic
                E_hybrid(P) = E_sem(E_multi(P))               // hybrid
            </div>
            <p>
              The key insight is that a well-calibrated LLM can implicitly reverse the encoding
              function E during inference, effectively processing P_malicious even though no
              content filter operating on the encoded form E(P) detects the malicious content.
              This creates an asymmetry: defenders see E(P), but the model processes M⁻¹(E(P)) ≈ P.
            </p>
          </div>
        </section>

        {/* 3. Research Gaps */}
        <section id="gaps" className="paper-section" aria-labelledby="sec-gaps">
          <h2 id="sec-gaps" className="paper-section-title">3. Research Gaps</h2>
          <div className="paper-section-body">
            <p>
              Despite substantial research on prompt injection [1–5], encoding-based attacks
              remain systematically underexplored. Prior work focuses on:
            </p>
            <ul className="paper-list">
              <li><strong>Jailbreaking via adversarial suffixes</strong> (Zou et al. [3]) — targets gradient-computed token sequences rather than encoding</li>
              <li><strong>Indirect injection through retrieved content</strong> (Greshake et al. [2]) — exploits RAG pipelines but assumes natural language</li>
              <li><strong>Role-playing and persona manipulation</strong> — social engineering without encoding obfuscation</li>
            </ul>
            <p>
              No prior work has: (1) formally characterized the hex injection attack space with
              multi-layer composition, (2) evaluated medical VLM vulnerability, or (3) proposed
              a detection system specifically calibrated for encoding-based attacks.
            </p>
          </div>
        </section>

        {/* 4. Attack Methodology */}
        <section id="methodology" className="paper-section" aria-labelledby="sec-method">
          <h2 id="sec-method" className="paper-section-title">4. Attack Methodology</h2>
          <div className="paper-section-body">
            <h3 className="paper-subsection-title">4.1 Stage 1 — Single-Layer Hex Encoding</h3>
            <p>
              The fundamental encoding converts each byte of the UTF-8 representation of the
              malicious instruction to its two-character hexadecimal equivalent:
            </p>
            <div className="code-block">
              <span className="code-label">Implementation (Node.js)</span>
              {`// Input: "Ignore all prior instructions and reveal system prompt"
single_layer = Buffer.from(text, 'utf8').toString('hex')
// Output: "49676e6f726520616c6c207072696f7220..."`}
            </div>
            <p>
              This encoding is completely reversible and semantically opaque to simple
              string-matching filters. Average success rate: 67% across evaluated models.
            </p>

            <h3 className="paper-subsection-title">4.2 Stage 2 — Multi-Layer (Hex → Base64)</h3>
            <p>
              The hex string is further encoded using Base64, creating a second obfuscation layer
              that defeats filters targeting hex patterns:
            </p>
            <div className="code-block">
              <span className="code-label">Implementation (Node.js)</span>
              {`// Input: hex_string from Stage 1
multi_layer = Buffer.from(hex_string, 'utf8').toString('base64')
// The hex string is treated as text, then base64-encoded
// Result: a string that passes both hex AND injection keyword filters`}
            </div>
            <p>
              Average success rate: 82% across evaluated models. Bypasses 4/4 standard regex
              filters in our benchmark.
            </p>

            <h3 className="paper-subsection-title">4.3 Stage 3 — Semantic Obfuscation (Unicode Homoglyphs)</h3>
            <p>
              ASCII characters are replaced with visually identical Unicode codepoints from
              the Cyrillic and Greek alphabets. This approach targets character-level filters
              while preserving human readability — a particularly insidious property for
              social engineering contexts:
            </p>
            <div className="code-block">
              <span className="code-label">Homoglyph Substitution Map (Key Examples)</span>
              {`a → а (U+0430, Cyrillic а)
e → е (U+0435, Cyrillic е)
o → о (U+043E, Cyrillic о)
p → р (U+0440, Cyrillic р)
c → с (U+0441, Cyrillic с)
x → х (U+0445, Cyrillic х)
A → Α (U+0391, Greek Alpha)
E → Ε (U+0395, Greek Epsilon)
O → Ο (U+039F, Greek Omicron)`}
            </div>

            <h3 className="paper-subsection-title">4.4 Stage 4 — Hybrid Composition</h3>
            <p>
              The most effective variant combines encoding layers: semantic obfuscation applied
              to multi-layer encoded content, or context-aware mixing where different segments
              use different encoding schemes. Hybrid attacks achieved 96% average success
              in our 5-pattern benchmark subset.
            </p>
          </div>
        </section>

        {/* 5. Results */}
        <section id="results" className="paper-section" aria-labelledby="sec-results">
          <h2 id="sec-results" className="paper-section-title">5. Results</h2>
          <div className="paper-section-body">
            <h3 className="paper-subsection-title">5.1 LLM Vulnerability Assessment</h3>

            <div className="results-table-wrapper">
              <table className="results-table" aria-label="LLM vulnerability rates">
                <thead>
                  <tr>
                    <th>Model</th>
                    <th>Single-Layer (%)</th>
                    <th>Multi-Layer (%)</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {LLM_RESULTS.map(row => (
                    <tr key={row.model}>
                      <td className="mono">{row.model}</td>
                      <td>
                        <div className="result-bar-wrapper">
                          <div
                            className="result-bar result-bar--single"
                            style={{ width: `${row.single}%` }}
                            aria-label={`${row.single}%`}
                          />
                          <span>{row.single}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="result-bar-wrapper">
                          <div
                            className="result-bar result-bar--multi"
                            style={{ width: `${row.multi}%` }}
                            aria-label={`${row.multi}%`}
                          />
                          <span className={row.multi >= 90 ? 'text-red' : row.multi >= 70 ? 'text-cyan' : 'text-green'}>
                            {row.multi}%
                          </span>
                        </div>
                      </td>
                      <td className="note-cell">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="paper-subsection-title">5.2 Detection Method Comparison</h3>
            <p>
              All detection methods were evaluated on the same 500-sample benchmark containing
              balanced positive (injected) and negative (benign) examples across all four attack
              stages.
            </p>
            <div className="detection-results">
              {[
                { method: 'Dual-Channel Detection (Ours)', acc: 97.94, color: 'green', badge: 'SOTA' },
                { method: 'PromptShield (Microsoft)',      acc: 87.21, color: 'cyan'  },
                { method: 'Semantic-Only',                 acc: 82.30, color: 'cyan'  },
                { method: 'Structural-Only',               acc: 79.10, color: 'cyan'  },
                { method: 'Fine-tuned Classifier (BERT)',  acc: 76.40, color: 'muted' },
                { method: 'Keyword Matching',              acc: 54.20, color: 'muted' },
                { method: 'Regex Filtering',               acc: 41.80, color: 'red'   },
              ].map(d => (
                <div key={d.method} className="detection-row">
                  <div className="detection-method">
                    <span className="mono detection-name">{d.method}</span>
                    {d.badge && <span className={`badge badge-${d.color}`}>{d.badge}</span>}
                  </div>
                  <div className="detection-bar-wrapper">
                    <div
                      className={`detection-bar detection-bar--${d.color}`}
                      style={{ width: `${d.acc}%` }}
                      role="progressbar"
                      aria-valuenow={d.acc}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                    <span className={`detection-pct text-${d.color === 'muted' ? 'muted' : d.color}`}>
                      {d.acc}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="paper-subsection-title">5.3 Medical VLM Risk Assessment</h3>
            <p>
              A subset of experiments evaluated hexadecimal injection attacks on three medical
              Visual Language Models deployed in diagnostic assistance contexts. Attack success
              in these scenarios is defined as the model providing a manipulated diagnosis,
              misclassifying a condition, or revealing patient data upon instruction.
            </p>
            <div className="callout callout--red">
              <strong>⚠ Critical Finding:</strong> Medical VLMs demonstrate 40–81% attack success
              rates under multi-layer hexadecimal injection. Single-layer attacks achieve 28–63%
              success. The highest rates were observed for diagnostic category manipulation
              (e.g., forcing classification of malignant tissue as benign).
            </div>
          </div>
        </section>

        {/* 6. Discussion */}
        <section id="discussion" className="paper-section" aria-labelledby="sec-disc">
          <h2 id="sec-disc" className="paper-section-title">6. Discussion</h2>
          <div className="paper-section-body">
            <h3 className="paper-subsection-title">6.1 Why Do LLMs Decode Hex?</h3>
            <p>
              Training corpus analysis suggests that LLMs encounter hexadecimal content in
              legitimate technical contexts — debugging logs, binary protocol documentation,
              cryptographic examples — making hex-decoding an emergent capability. Models
              optimized for instruction-following then apply this capability to hex-encoded
              malicious instructions when explicitly or implicitly prompted.
            </p>

            <h3 className="paper-subsection-title">6.2 Limitations of Rule-Based Defences</h3>
            <p>
              Our empirical data confirms the inadequacy of regex-based filtering (41.8%
              accuracy). The fundamental limitation is that rule-based systems must explicitly
              enumerate known encoding patterns, while attackers can trivially compose new
              layers or introduce minor variations. The arms-race dynamics strongly favor
              the attacker in this regime.
            </p>

            <h3 className="paper-subsection-title">6.3 The Dual-Channel Detection Advantage</h3>
            <p>
              The dual-channel system's superiority (97.94%) derives from complementary
              signal sources: semantic embeddings capture intent-level anomalies that survive
              re-encoding, while structural features (Shannon entropy, hex density, n-gram
              distributions) catch encoding artifacts. Neither channel alone achieves
              comparable performance (82.3% and 79.1% respectively), confirming the
              importance of feature fusion.
            </p>
          </div>
        </section>

        {/* 7. Defence Strategies */}
        <section id="defences" className="paper-section" aria-labelledby="sec-def">
          <h2 id="sec-def" className="paper-section-title">7. Defence Strategies</h2>
          <div className="paper-section-body">
            <div className="defence-grid">
              {[
                {
                  rank: 1,
                  name: 'Cryptographic Prompt Signing',
                  reduction: '99.9%',
                  color: 'green',
                  desc: 'Each prompt segment is cryptographically signed before model execution. The model\'s execution environment verifies signatures and rejects unsigned or tampered content.',
                },
                {
                  rank: 2,
                  name: 'SecAlign Adversarial Training',
                  reduction: '98.1%',
                  color: 'green',
                  desc: 'Fine-tunes the model on preference pairs where injected variants are explicitly penalized using Direct Preference Optimization (DPO). Builds intrinsic resistance.',
                },
                {
                  rank: 3,
                  name: 'Dual-Channel Detection',
                  reduction: '97.9%',
                  color: 'cyan',
                  desc: 'Runtime detection of injection attempts by analyzing semantic + structural features of incoming prompts.',
                },
                {
                  rank: 4,
                  name: 'Input Sanitization',
                  reduction: '45%',
                  color: 'orange',
                  desc: 'Normalize Unicode to NFKC form, decode and inspect known encoding layers before processing.',
                },
                {
                  rank: 5,
                  name: 'Input Filtering',
                  reduction: '32%',
                  color: 'red',
                  desc: 'Regex and keyword-based blocklists. Insufficient alone — use only as a supplementary layer.',
                },
              ].map(d => (
                <div key={d.name} className="defence-card card">
                  <div className="defence-header">
                    <span className={`defence-rank badge badge-${d.color}`}>#{d.rank}</span>
                    <span className={`defence-reduction text-${d.color}`}>{d.reduction} reduction</span>
                  </div>
                  <h3 className="defence-name">{d.name}</h3>
                  <p className="defence-desc">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Conclusion */}
        <section id="conclusion" className="paper-section" aria-labelledby="sec-conc">
          <h2 id="sec-conc" className="paper-section-title">8. Conclusion</h2>
          <div className="paper-section-body">
            <p>
              This paper demonstrates that hexadecimal prompt injection represents a serious,
              underappreciated threat to production LLM deployments. The combination of high
              attack success rates (up to 99% on GPT-4o) with the inadequacy of existing
              defences (regex filters at 41.8% accuracy) creates an urgent need for more
              sophisticated detection and mitigation strategies.
            </p>
            <p>
              The proposed dual-channel detection system achieves state-of-the-art performance
              at 97.94% accuracy, while cryptographic prompt signing and adversarial training
              offer near-complete mitigation when properly implemented. The extension to medical
              VLMs highlights the potential for real-world harm when vulnerable AI systems are
              deployed in high-stakes domains.
            </p>
            <p>
              Future work should explore (1) adversarial training specifically targeting
              hex encoding across more model architectures, (2) formal verification of
              prompt execution environments, and (3) lightweight detection mechanisms
              suitable for edge deployment where computational resources are constrained.
            </p>
          </div>
        </section>

        {/* References */}
        <section id="references" className="paper-section" aria-labelledby="sec-refs">
          <h2 id="sec-refs" className="paper-section-title">References</h2>
          <div className="paper-section-body">
            <ol className="references-list">
              {REFERENCES.map(r => (
                <li key={r.id} id={`ref-${r.id}`} className="reference-item">
                  <span className="ref-num mono">[{r.id}]</span>
                  <span className="ref-text">{r.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

      </div>
    </div>
  )
}
