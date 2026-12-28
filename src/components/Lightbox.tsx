import { useCallback, useEffect, useRef, useState } from 'react'

interface LightboxProps {
  images: string[]
  alt: string
  label: string
  caption: string
  initialIndex?: number
  onClose: () => void
}

function Lightbox({ images, alt, label, caption, initialIndex = 0, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const total = images.length

  const prev = useCallback(() => {
    setIndex((current) => (current - 1 + total) % total)
  }, [total])

  const next = useCallback(() => {
    setIndex((current) => (current + 1) % total)
  }, [total])

  useEffect(() => {
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      trigger?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key === 'ArrowLeft') {
        prev()
        return
      }
      if (event.key === 'ArrowRight') {
        next()
        return
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const buttons = Array.from(dialogRef.current.querySelectorAll<HTMLButtonElement>('button'))
        if (buttons.length === 0) return
        const first = buttons[0]
        const last = buttons[buttons.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  return (
    <div
      className="lightbox"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="lightbox-inner"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        ref={dialogRef}
      >
        <div className="lightbox-stage">
          <img src={images[index]} alt={`${alt} — ${index + 1} of ${total}`} />
        </div>
        <div className="lightbox-bar">
          <span className="lightbox-caption">
            {caption}
            {caption ? ' · ' : ''}
            {index + 1} / {total}
          </span>
          <div className="lightbox-controls">
            {total > 1 && (
              <>
                <button type="button" className="lightbox-btn" onClick={prev}>
                  ← Prev
                </button>
                <button type="button" className="lightbox-btn" onClick={next}>
                  Next →
                </button>
              </>
            )}
            <button type="button" className="lightbox-close" onClick={onClose} ref={closeButtonRef}>
              Close ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Lightbox
