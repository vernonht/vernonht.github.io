import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/portfolio'
import useSectionAnalytics from '../hooks/useSectionAnalytics'
import { copyText } from '../utils/clipboard'

function ContactCTA() {
  useSectionAnalytics({
    sectionName: 'Contact',
    sectionId: 'contact',
    threshold: 0.3,
  })

  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleCopy = async () => {
    setCopied(true)
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 2000)
    await copyText(PROFILE.email)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="wrap">
        <div className="contact-card">
          <div>
            <div className="mono contact-kicker">06 / Contact</div>
            <h2>
              Have a hard platform problem?
              <br />
              Let’s build the thing.
            </h2>
            <p>
              Open to senior engineering conversations, interesting collaborations, or a good
              technical discussion.
            </p>
          </div>
          <div className="contact-actions">
            <a
              className="btn btn-accent"
              href={`mailto:${PROFILE.email}?subject=Hello%20Jian%20Hao`}
            >
              Email {PROFILE.email} ↗
            </a>
            <button type="button" className="btn contact-outline-btn" onClick={handleCopy}>
              {copied ? 'Copied ✓' : 'Copy email address'}
            </button>
            <a
              className="btn contact-outline-btn"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA
