function BlueprintCard() {
  return (
    <svg
      viewBox="0 0 340 178"
      width="100%"
      fill="none"
      role="img"
      aria-label="Product-agnostic architecture blueprint: web apps, micro-frontends and mobile web interfaces over design systems, CMS and service layers, connected via synchronous APIs and event-driven architecture to backend services, caching and data stores"
    >
      {/* Frontend surfaces (generic patterns) */}
      <rect
        x="0"
        y="2"
        width="106"
        height="32"
        rx="5"
        fill="var(--color-bg)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="53"
        y="22"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        Web Apps
      </text>
      <rect
        x="117"
        y="2"
        width="106"
        height="32"
        rx="5"
        fill="var(--color-bg)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="170"
        y="22"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.5"
        fill="var(--color-text)"
      >
        Micro-Frontends
      </text>
      <rect
        x="234"
        y="2"
        width="106"
        height="32"
        rx="5"
        fill="var(--color-bg)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="287"
        y="22"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        Mobile Web
      </text>

      {/* Connectors to platform layer */}
      <path d="M53 34V48M170 34V48M287 34V48" stroke="var(--color-accent)" strokeWidth="1.6" />

      {/* Platform / design system spine */}
      <rect
        x="0"
        y="48"
        width="340"
        height="32"
        rx="5"
        fill="var(--color-accent-soft)"
        stroke="var(--color-accent)"
      />
      <text
        x="170"
        y="68"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.8"
        fill="var(--color-text)"
      >
        Design Systems · CMS · Service Layer
      </text>

      {/* Connectors to API & eventing */}
      <path d="M82 80V94M258 80V94" stroke="var(--color-accent)" strokeWidth="1.6" />

      {/* Sync APIs + Event-driven architecture (pattern-level) */}
      <rect
        x="0"
        y="94"
        width="164"
        height="34"
        rx="5"
        fill="var(--color-bg)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="82"
        y="115"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        Synchronous APIs
      </text>

      <rect
        x="176"
        y="94"
        width="164"
        height="34"
        rx="5"
        fill="var(--color-bg)"
        stroke="var(--color-accent)"
        strokeWidth="1.4"
      />
      <text
        x="258"
        y="115"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.2"
        fontWeight="600"
        fill="var(--color-text)"
      >
        Event-Driven Architecture
      </text>

      {/* Event/API bus down to backend & data */}
      <path
        d="M82 128V136M258 128V136M53 136H287M53 136V144M170 136V144M287 136V144"
        stroke="var(--color-accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="170" cy="136" r="2.5" fill="var(--color-accent)" />

      {/* Backend & data capabilities */}
      <rect
        x="0"
        y="144"
        width="106"
        height="30"
        rx="5"
        fill="var(--color-bg)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="53"
        y="163"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        API Services
      </text>
      <rect
        x="117"
        y="144"
        width="106"
        height="30"
        rx="5"
        fill="var(--color-bg)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="170"
        y="163"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        Caching
      </text>
      <rect
        x="234"
        y="144"
        width="106"
        height="30"
        rx="5"
        fill="var(--color-bg)"
        stroke="var(--color-border-strong)"
      />
      <text
        x="287"
        y="163"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        fill="var(--color-text)"
      >
        Data Stores
      </text>
    </svg>
  )
}

export default BlueprintCard
