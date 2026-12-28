import { calculateYearsOfExperience } from '../utils/helpers'

function ImpactLedger() {
  const years = calculateYearsOfExperience(2017, 5)

  return (
    <div className="wrap">
      <div className="ledger" aria-label="Career impact metrics">
        <div className="ledger-item">
          <div className="ledger-num">
            70<span>%</span>
          </div>
          <div className="ledger-label">Fewer API requests</div>
          <div className="ledger-sub">Mindvalley · caching &amp; deduplication (−50% traffic)</div>
        </div>
        <div className="ledger-item">
          <div className="ledger-num">7</div>
          <div className="ledger-label">Teams shipping independently</div>
          <div className="ledger-sub">Custom Storyblok CMS components</div>
        </div>
        <div className="ledger-item">
          <div className="ledger-num">
            <span>{years}</span>
            <span>+</span>
          </div>
          <div className="ledger-label">Years in production</div>
          <div className="ledger-sub">Fintech · mobility · media · recruitment</div>
        </div>
        <div className="ledger-item">
          <div className="ledger-num">
            118<span>+</span>
          </div>
          <div className="ledger-label">Tests in recent side builds</div>
          <div className="ledger-sub">91 locker system + 27 Go race-tested concurrency</div>
        </div>
      </div>
    </div>
  )
}

export default ImpactLedger
