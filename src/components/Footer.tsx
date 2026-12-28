import { PROFILE } from '../data/portfolio'
import useSectionAnalytics from '../hooks/useSectionAnalytics'

function Footer() {
  const currentYear = new Date().getFullYear()
  useSectionAnalytics({
    sectionName: 'Contact/Footer',
    sectionId: 'footer',
    threshold: 0.5,
  })

  return (
    <footer id="footer" className="site-footer">
      <div className="wrap footer-inner">
        <span>&copy; {currentYear} Chu Jian Hao · Senior Software Engineer</span>
        <div className="footer-links">
          <a href="#ai-workflow">AI Workflow</a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={`mailto:${PROFILE.email}`}>Email</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
