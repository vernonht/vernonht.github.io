import type { ReactNode } from 'react'

interface SectionHeadingProps {
  kicker: string
  title: ReactNode
  trailing?: ReactNode
}

function SectionHeading({ kicker, title, trailing }: SectionHeadingProps) {
  return (
    <div className="section-head">
      <div>
        <div className="section-kicker mono">{kicker}</div>
        <h2 className="section-title">{title}</h2>
      </div>
      {trailing}
    </div>
  )
}

export default SectionHeading
