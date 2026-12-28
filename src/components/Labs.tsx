import { LABS, PROFILE } from '../data/portfolio'
import useSectionAnalytics from '../hooks/useSectionAnalytics'
import SectionHeading from './SectionHeading'
import TextParts from './TextParts'

function LockerVisual() {
  return (
    <svg viewBox="0 0 460 44" width="100%" height="44" fill="none">
      <rect
        x="2"
        y="8"
        width="88"
        height="28"
        rx="4"
        fill="var(--color-sage)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="46"
        y="26"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        AVAILABLE
      </text>
      <path d="M94 22 H116" stroke="var(--color-accent)" strokeWidth="2" />
      <rect
        x="120"
        y="8"
        width="64"
        height="28"
        rx="4"
        fill="var(--color-accent-soft)"
        stroke="var(--color-accent)"
      />
      <text
        x="152"
        y="26"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        HOLD
      </text>
      <path d="M188 22 H210" stroke="var(--color-accent)" strokeWidth="2" />
      <rect
        x="214"
        y="8"
        width="88"
        height="28"
        rx="4"
        fill="var(--color-sage)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="258"
        y="26"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        OCCUPIED
      </text>
      <path d="M302 22 H324" stroke="var(--color-accent)" strokeWidth="2" />
      <rect
        x="328"
        y="8"
        width="124"
        height="28"
        rx="4"
        fill="var(--color-bg)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="390"
        y="26"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        DB PRICING
      </text>
    </svg>
  )
}

function QueueVisual() {
  return (
    <svg viewBox="0 0 460 44" width="100%" height="44" fill="none">
      <rect x="2" y="8" width="70" height="28" rx="4" fill="var(--color-accent)" />
      <text x="37" y="26" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#fff">
        VIP
      </text>
      <rect
        x="78"
        y="8"
        width="88"
        height="28"
        rx="4"
        fill="var(--color-sage)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="122"
        y="26"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        FIFO →
      </text>
      <rect
        x="182"
        y="8"
        width="92"
        height="28"
        rx="4"
        fill="var(--color-accent-soft)"
        stroke="var(--color-accent)"
      />
      <text
        x="228"
        y="26"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        Goroutines
      </text>
      <path d="M278 22 H302" stroke="var(--color-accent)" strokeWidth="2" />
      <rect
        x="306"
        y="8"
        width="150"
        height="28"
        rx="4"
        fill="var(--color-bg)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="381"
        y="26"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        WS Fan-out
      </text>
    </svg>
  )
}

function Labs() {
  useSectionAnalytics({
    sectionName: 'Labs',
    sectionId: 'labs',
    threshold: 0.2,
  })

  return (
    <section id="labs" className="block">
      <div className="wrap">
        <SectionHeading
          kicker="03 / Labs & Open Source"
          title="Side builds with sharp constraints."
          trailing={
            <a
              className="text-link"
              href={PROFILE.githubRepos}
              target="_blank"
              rel="noopener noreferrer"
            >
              All repositories on GitHub ↗
            </a>
          }
        />

        <div className="labs-grid">
          {LABS.map((lab) => (
            <article className="lab-card" key={lab.id}>
              <div className="lab-top mono">
                <span>{lab.meta}</span>
                <span className="lab-badge">{lab.badge}</span>
              </div>
              <h3>{lab.title}</h3>
              {lab.visual && (
                <div className="lab-visual" aria-hidden="true">
                  {lab.visual === 'locker' ? <LockerVisual /> : <QueueVisual />}
                </div>
              )}
              <p>
                <TextParts parts={lab.description} />
              </p>
              <ul className="tags">
                {lab.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="lab-links">
                {lab.links.map((link) => (
                  <a
                    key={link.href}
                    className="text-link"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Labs
