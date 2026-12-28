import { AIDLC_STEPS } from '../data/portfolio'
import useSectionAnalytics from '../hooks/useSectionAnalytics'
import SectionHeading from './SectionHeading'
import TextParts from './TextParts'

function AIDLC() {
  useSectionAnalytics({
    sectionName: 'AIDLC',
    sectionId: 'aidlc',
    threshold: 0.2,
  })

  return (
    <section id="aidlc" className="block">
      <div className="wrap">
        <SectionHeading
          kicker="02 / AI Development Life Cycle"
          title={
            <>
              AIDLC: two repos, clear guardrails,
              <br />
              human-approved PRs.
            </>
          }
        />

        <p className="aidlc-intro">
          <strong>AIDLC (AI Development Life Cycle)</strong> keeps AI process out of application
          source code. Skills, docs, guardrails, and MCP connectors live in a{' '}
          <strong>separate AIDLC repository</strong>. From there, the workflow reads the actual code
          repo and proposes changes back through <strong>Pull Requests</strong> — gated by human
          approval.
        </p>

        <div className="aidlc-layout">
          <div className="diagram-card">
            <div className="diagram-scroll">
              <svg
                viewBox="0 0 800 376"
                fill="none"
                role="img"
                aria-label="AIDLC architecture diagram: AIDLC repository containing Skills, Docs, Guardrails, Jira MCP and Confluence MCP connectors, reading code from a separate Working Code repository and returning PR changes through a Human Approvals gate"
              >
                {/* LEFT: AIDLC Repo */}
                <rect
                  x="10"
                  y="20"
                  width="300"
                  height="336"
                  rx="10"
                  fill="var(--color-surface)"
                  stroke="var(--color-accent)"
                  strokeWidth="1.6"
                />
                <text
                  x="28"
                  y="48"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fill="var(--color-accent)"
                >
                  REPO A · GOVERNANCE &amp; SKILLS
                </text>
                <text
                  x="28"
                  y="74"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="19"
                  fontWeight="700"
                  fill="var(--color-text)"
                >
                  AIDLC Repo
                </text>
                <text
                  x="28"
                  y="96"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12"
                  fill="var(--color-text-light)"
                >
                  Separate from application code
                </text>

                {/* 3 core asset tiles */}
                <rect
                  x="26"
                  y="112"
                  width="82"
                  height="48"
                  rx="6"
                  fill="var(--color-accent-soft)"
                  stroke="var(--color-border-strong)"
                />
                <text
                  x="67"
                  y="141"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  Skills
                </text>
                <rect
                  x="119"
                  y="112"
                  width="82"
                  height="48"
                  rx="6"
                  fill="var(--color-accent-soft)"
                  stroke="var(--color-border-strong)"
                />
                <text
                  x="160"
                  y="141"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  Docs
                </text>
                <rect
                  x="212"
                  y="112"
                  width="82"
                  height="48"
                  rx="6"
                  fill="var(--color-accent-soft)"
                  stroke="var(--color-border-strong)"
                />
                <text
                  x="253"
                  y="141"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="11"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  Guardrails
                </text>

                {/* MCP connectors */}
                <text
                  x="26"
                  y="186"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fill="var(--color-text-light)"
                >
                  EXTERNAL CONTEXT VIA MCP
                </text>
                <rect
                  x="26"
                  y="196"
                  width="128"
                  height="50"
                  rx="6"
                  fill="var(--color-bg)"
                  stroke="var(--color-border-strong)"
                />
                <text
                  x="90"
                  y="218"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12.5"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  Jira
                </text>
                <text
                  x="90"
                  y="235"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="10"
                  fill="var(--color-text-light)"
                >
                  MCP server
                </text>
                <rect
                  x="166"
                  y="196"
                  width="128"
                  height="50"
                  rx="6"
                  fill="var(--color-bg)"
                  stroke="var(--color-border-strong)"
                />
                <text
                  x="230"
                  y="218"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  Confluence
                </text>
                <text
                  x="230"
                  y="235"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="10"
                  fill="var(--color-text-light)"
                >
                  MCP server
                </text>

                {/* Ownership strip */}
                <rect
                  x="26"
                  y="272"
                  width="268"
                  height="54"
                  rx="6"
                  fill="var(--color-bg)"
                  stroke="var(--color-border-strong)"
                  strokeDasharray="4 3"
                />
                <text
                  x="160"
                  y="294"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="11.5"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  Versioned in Git · owned separately
                </text>
                <text
                  x="160"
                  y="312"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="10"
                  fill="var(--color-text-light)"
                >
                  AI scaffolding never mixes into app code
                </text>

                {/* RIGHT: Working Code Repo */}
                <rect
                  x="500"
                  y="20"
                  width="290"
                  height="336"
                  rx="10"
                  fill="var(--color-surface)"
                  stroke="var(--color-border-strong)"
                  strokeWidth="1.6"
                />
                <text
                  x="518"
                  y="48"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fill="var(--color-text-light)"
                >
                  REPO B · APPLICATION
                </text>
                <text
                  x="518"
                  y="74"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="19"
                  fontWeight="700"
                  fill="var(--color-text)"
                >
                  Working Code Repo
                </text>
                <text
                  x="518"
                  y="96"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12"
                  fill="var(--color-text-light)"
                >
                  Actual codebase under development
                </text>

                <rect
                  x="518"
                  y="112"
                  width="254"
                  height="48"
                  rx="6"
                  fill="var(--color-bg)"
                  stroke="var(--color-border-strong)"
                />
                <text
                  x="645"
                  y="133"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12.5"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  Application source
                </text>
                <text
                  x="645"
                  y="149"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="10"
                  fill="var(--color-text-light)"
                >
                  Real files, conventions &amp; tests
                </text>

                <rect
                  x="518"
                  y="196"
                  width="254"
                  height="54"
                  rx="6"
                  fill="var(--color-accent-soft)"
                  stroke="var(--color-accent)"
                  strokeWidth="1.5"
                />
                <text
                  x="645"
                  y="219"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12.5"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  Pull Request
                </text>
                <text
                  x="645"
                  y="236"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="10"
                  fill="var(--color-text-light)"
                >
                  Receives AIDLC PR changes
                </text>

                <path d="M645 250V273" stroke="var(--color-accent)" strokeWidth="1.8" />
                <polygon points="645,280 640.5,272 649.5,272" fill="var(--color-accent)" />

                <rect
                  x="518"
                  y="280"
                  width="254"
                  height="50"
                  rx="6"
                  fill="var(--color-bg)"
                  stroke="var(--color-border-strong)"
                />
                <text
                  x="645"
                  y="301"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12.5"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  CI checks &amp; merge
                </text>
                <text
                  x="645"
                  y="318"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="10"
                  fill="var(--color-text-light)"
                >
                  Tests · lint · review before main
                </text>

                {/* MIDDLE LANE: Read path (Code Repo -> AIDLC) */}
                <path d="M498 136H322" stroke="var(--color-text)" strokeWidth="1.6" />
                <polygon points="314,136 322,131.5 322,140.5" fill="var(--color-text)" />
                <text
                  x="405"
                  y="120"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  Reads code
                </text>
                <text
                  x="405"
                  y="158"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="10.5"
                  fill="var(--color-text-light)"
                >
                  from real repo
                </text>

                {/* MIDDLE LANE: Gated PR path (AIDLC -> Human Approvals -> Code Repo) */}
                <text
                  x="405"
                  y="184"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  fill="var(--color-accent)"
                >
                  PR changes
                </text>
                <path d="M310 223H330" stroke="var(--color-accent)" strokeWidth="2.2" />
                <polygon points="338,223 329,218 329,228" fill="var(--color-accent)" />
                <rect x="338" y="196" width="134" height="54" rx="8" fill="var(--color-accent)" />
                <text
                  x="405"
                  y="229"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="12"
                  fontWeight="700"
                  fill="var(--color-on-accent)"
                >
                  Human Approvals
                </text>
                <path d="M472 223H491" stroke="var(--color-accent)" strokeWidth="2.2" />
                <polygon points="500,223 491,218 491,228" fill="var(--color-accent)" />
              </svg>
            </div>
            <div className="swipe-hint mono">← Swipe diagram horizontally to explore →</div>
            <div className="diagram-legend">
              <span className="legend-item">
                <span className="legend-line" aria-hidden="true" /> Read-only context flow
              </span>
              <span className="legend-item">
                <span className="legend-line accent" aria-hidden="true" /> Gated PR write path
              </span>
              <span className="legend-item">
                <span className="legend-box" aria-hidden="true" /> Human sign-off required
              </span>
            </div>
          </div>

          <div>
            <div className="steps-list">
              {AIDLC_STEPS.map((step) => (
                <div className="step" key={step.number}>
                  <div className="step-num">{step.number}</div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>
                      <TextParts parts={step.body} />
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="principle-callout">
              <strong>Why separate repos?</strong> Governance, prompts, skills, and guardrails can
              evolve on their own cadence and be shared across projects — while application
              repositories stay clean and protected by standard PR review.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AIDLC
