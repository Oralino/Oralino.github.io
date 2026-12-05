import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { ProjectImage } from '../../types/project.ts'

interface ImageLightboxProps {
  images: ProjectImage[]
  index: number | null
  onChangeIndex: (next: number) => void
  onClose: () => void
}

/** In-page zoomed image lightbox with keyboard navigation and focus restoration. */
export default function ImageLightbox({
  images,
  index,
  onChangeIndex,
  onClose,
}: ImageLightboxProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const isOpen = index !== null && images[index] !== undefined

  useEffect(() => {
    if (!isOpen) return
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    closeBtnRef.current?.focus()
    return () => {
      previousFocusRef.current?.focus()
      previousFocusRef.current = null
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || index === null) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopImmediatePropagation()
        onClose()
        return
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        e.preventDefault()
        e.stopImmediatePropagation()
        onChangeIndex((index - 1 + images.length) % images.length)
        return
      }
      if (e.key === 'ArrowRight' && images.length > 1) {
        e.preventDefault()
        e.stopImmediatePropagation()
        onChangeIndex((index + 1) % images.length)
        return
      }
      if (e.key === 'Tab' && cardRef.current) {
        e.stopImmediatePropagation()
        const focusables = [
          ...cardRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        ]
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    // Capture phase ensures Escape/Arrows stay in the lightbox even over MapDialog.
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [images.length, index, isOpen, onChangeIndex, onClose])

  if (!isOpen || index === null) return null

  const image = images[index]
  const label = image.caption ?? image.alt
  const counter = `${String(index + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`

  return createPortal(
    <div
      className="fixed inset-0 z-[98] flex items-center justify-center bg-black/80 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[calc(100vh-32px)] max-w-[min(1200px,calc(100vw-32px))] flex-col border-2 border-border-strong bg-bg text-text shadow-[0_0_0_3px_var(--bg),0_0_0_5px_var(--ink)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-strong bg-surface px-4 py-2.5">
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="shrink-0 font-mono text-xs font-bold tracking-[0.14em] text-accent">
              {counter}
            </span>
            <span className="truncate font-mono text-xs text-muted">
              {label}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    onChangeIndex((index - 1 + images.length) % images.length)
                  }
                  className="inline-flex h-8 min-w-8 items-center justify-center border border-border-strong bg-bg px-2.5 font-mono text-xs font-bold text-text focus-ring transition-colors hover:bg-text hover:text-bg"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => onChangeIndex((index + 1) % images.length)}
                  className="inline-flex h-8 min-w-8 items-center justify-center border border-border-strong bg-bg px-2.5 font-mono text-xs font-bold text-text focus-ring transition-colors hover:bg-text hover:text-bg"
                >
                  →
                </button>
              </>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close image preview"
              onClick={onClose}
              className="inline-flex h-8 min-w-8 items-center justify-center border border-border-strong bg-text px-2.5 font-mono text-xs font-bold text-bg focus-ring transition-colors hover:border-accent hover:bg-accent hover:text-[#e2dac4]"
            >
              X
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-bg p-3 sm:p-5">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="h-auto max-h-[calc(100vh-148px)] w-auto max-w-full border border-border object-contain"
          />
        </div>
      </div>
    </div>,
    document.body,
  )
}
