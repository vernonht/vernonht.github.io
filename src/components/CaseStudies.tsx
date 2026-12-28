import { useState } from 'react'
import { CASE_FILTERS, CASE_STUDIES } from '../data/portfolio'
import type { CaseCategory, CaseStudy } from '../types/portfolio'
import useSectionAnalytics from '../hooks/useSectionAnalytics'
import Lightbox from './Lightbox'
import SectionHeading from './SectionHeading'

function CaseStudies() {
  useSectionAnalytics({
    sectionName: 'Case Studies',
    sectionId: 'work',
    threshold: 0.1,
  })

  const [filter, setFilter] = useState<'all' | CaseCategory>('all')
  const [lightbox, setLightbox] = useState<{ study: CaseStudy; index: number } | null>(null)

  const visibleStudies = CASE_STUDIES.filter(
    (study) => filter === 'all' || study.categories.includes(filter)
  )

  return (
    <section id="work" className="block">
      <div className="wrap">
        <SectionHeading
          kicker="01 / Selected Work"
          title={
            <>
              Products built for real operations,
              <br />
              not just screenshots.
            </>
          }
        />

        <div className="filter-bar" role="group" aria-label="Filter case studies">
          {CASE_FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={filter === option.id ? 'chip active' : 'chip'}
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="case-list">
          {visibleStudies.map((study) => (
            <article className="case" key={study.id} data-case-id={study.id}>
              <div className="case-media">
                {study.screenshots.length > 0 ? (
                  <>
                    <button
                      className="shot-btn"
                      type="button"
                      onClick={() => setLightbox({ study, index: 0 })}
                      aria-label={`Open ${study.title} screenshot gallery (${study.screenshots.length} images)`}
                    >
                      <img src={study.screenshots[0]} alt={study.screenshotAlt} loading="lazy" />
                    </button>
                    <div className="shot-caption mono">
                      <span>{study.mediaCaptionLeft}</span>
                      <span>
                        {study.mediaCaptionRight}
                        {study.screenshots.length > 1 ? ` · ${study.screenshots.length} shots` : ''}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="logo-panel">
                      {study.logoUrl && (
                        <img src={study.logoUrl} alt={study.screenshotAlt} className="logo-img" />
                      )}
                      {study.logoCaption && (
                        <div className="mono logo-caption">{study.logoCaption}</div>
                      )}
                    </div>
                    <div className="shot-caption mono">
                      <span>{study.mediaCaptionLeft}</span>
                      <span>{study.mediaCaptionRight}</span>
                    </div>
                  </>
                )}
              </div>

              <div>
                <span className="case-num mono">{study.numberLabel}</span>
                <h3>{study.title}</h3>
                <p>{study.description}</p>
                <dl className="case-facts">
                  {study.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="tags">
                  {study.tech.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="case-links">
                  {study.link && (
                    <a
                      className="text-link"
                      href={study.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {study.link.label}
                    </a>
                  )}
                  {study.screenshots.length > 1 && (
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setLightbox({ study, index: 0 })}
                    >
                      Screenshots ({study.screenshots.length}) →
                    </button>
                  )}
                  {study.metaNote && <span className="case-note mono">{study.metaNote}</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightbox && (
        <Lightbox
          images={lightbox.study.screenshots}
          alt={lightbox.study.screenshotAlt}
          label={lightbox.study.lightboxLabel}
          caption={lightbox.study.lightboxCaption}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  )
}

export default CaseStudies
