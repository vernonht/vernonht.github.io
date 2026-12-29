import { SKILL_GROUPS } from '../data/portfolio'
import useSectionAnalytics from '../hooks/useSectionAnalytics'
import SectionHeading from './SectionHeading'

function Skills() {
  useSectionAnalytics({
    sectionName: 'Skills',
    sectionId: 'stack',
    threshold: 0.3,
  })

  return (
    <section id="stack" className="block">
      <div className="wrap">
        <SectionHeading kicker="05 / Capabilities" title="Full-stack range, platform depth." />

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-group" key={group.id}>
              <h3>{group.title}</h3>
              <div className="skill-pills">
                {group.skills.map((skill) =>
                  skill.href ? (
                    <a key={skill.label} href={skill.href} className="skill-pill skill-pill-link">
                      {skill.label}
                    </a>
                  ) : (
                    <span key={skill.label} className="skill-pill">
                      {skill.label}
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
