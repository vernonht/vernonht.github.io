import { EDUCATION, EXPERIENCES } from '../data/portfolio'
import useSectionAnalytics from '../hooks/useSectionAnalytics'
import SectionHeading from './SectionHeading'
import TextParts from './TextParts'

function Experience() {
  useSectionAnalytics({
    sectionName: 'Experience',
    sectionId: 'experience',
    threshold: 0.15,
  })

  return (
    <section id="experience" className="block">
      <div className="wrap">
        <SectionHeading
          kicker="04 / Experience"
          title={
            <>
              Nine years, four industries,
              <br />
              one consistent thread: leverage.
            </>
          }
        />

        <div className="xp-list">
          {EXPERIENCES.map((exp) => (
            <div className="xp-row" key={exp.id}>
              <div className="xp-period">{exp.period}</div>
              <div>
                <h3>{exp.title}</h3>
                <div className="xp-company">{exp.company}</div>
                <div className="xp-loc">{exp.industry}</div>
              </div>
              <div>
                <ul className="xp-highlights">
                  {exp.highlights.map((parts, idx) => (
                    <li key={idx}>
                      <TextParts parts={parts} />
                    </li>
                  ))}
                </ul>
                <ul className="tags xp-tags">
                  {exp.tech.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="edu-banner">
          <div>
            <div className="mono edu-kicker">Education</div>
            <strong>{EDUCATION.degree}</strong> — {EDUCATION.institution}
          </div>
          <span className="mono edu-period">{EDUCATION.period}</span>
        </div>
      </div>
    </section>
  )
}

export default Experience
