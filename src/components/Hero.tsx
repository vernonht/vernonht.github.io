import { PROFILE } from '../data/portfolio'
import useSectionAnalytics from '../hooks/useSectionAnalytics'
import { calculateYearsOfExperience } from '../utils/helpers'
import BlueprintCard from './BlueprintCard'

function Hero() {
  useSectionAnalytics({
    sectionName: 'Hero',
    sectionId: 'hero',
    threshold: 0.3,
  })

  const years = calculateYearsOfExperience(2017, 5)

  return (
    <section className="hero" id="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow mono">
            <span className="dot" aria-hidden="true" />
            {PROFILE.role} · {PROFILE.location} ({PROFILE.timezone})
          </div>
          <h1>
            Building faster with AI,
            <br />
            <em>with humans in control.</em>
          </h1>
          <p className="hero-lead">
            Senior Software Engineer with <strong>{years}</strong>+ years across fintech, mobility,
            and digital media — from Vue/Nuxt and React/Next micro-frontends to NestJS, Laravel, and
            event-driven backends. I combine engineering rigor and AI-assisted workflows so speed
            never comes at the cost of quality.
          </p>
          <div className="hero-ctas">
            <a href="#work" className="btn btn-accent">
              Explore case studies →
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn">
              <i className="fa-brands fa-github" aria-hidden="true" />
              <span>GitHub ↗</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
              <i className="fa-brands fa-linkedin" aria-hidden="true" />
              <span>LinkedIn ↗</span>
            </a>
          </div>
        </div>

        <div className="portrait-card">
          <div className="stamp">Platform mindset · Full-stack hands</div>
          <div className="portrait-frame">
            <div className="profile-top">
              <div className="monogram" aria-hidden="true">
                {PROFILE.monogram}
              </div>
              <div>
                <div className="profile-name">{PROFILE.name}</div>
                <div className="profile-sub">
                  {PROFILE.role} · {PROFILE.location}
                </div>
              </div>
            </div>
            <div className="blueprint">
              <div className="mono blueprint-label">Architecture blueprint</div>
              <BlueprintCard />
            </div>
            <div className="profile-facts">
              <div>
                <span>Now</span>
                <span>Morningstar · Portfolio platforms</span>
              </div>
              <div>
                <span>Before</span>
                <span>Mindvalley · SOCAR · Jobstore</span>
              </div>
              <div>
                <span>Degree</span>
                <span>Info System Security · APU</span>
              </div>
            </div>
          </div>
          <div className="portrait-caption mono">
            <span>Fig. 01 — App blueprint</span>
            <a href="#ai-workflow" className="caption-link">
              How I use AI ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
