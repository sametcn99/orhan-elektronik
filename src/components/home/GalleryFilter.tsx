'use client'

import { motion } from 'motion/react'
import {
  type KeyboardEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { track } from '@/components/track'
import { useQuietMotion } from '@/components/ui/Motion'
import { type Category, categories, fullArchive } from '@/data/applications'
import styles from './GalleryFilter.module.css'

const choices = [fullArchive, ...categories]

type FilterProps = {
  value: Category
  onChange: (value: Category) => void
}

export function GalleryFilter({ value, onChange }: FilterProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const active = useRef<HTMLButtonElement>(null)
  const [cursor, setCursor] = useState<number | null>(null)
  const open = cursor !== null
  const selected = choices.findIndex((choice) => choice.slug === value.slug)
  const reduced = useQuietMotion()

  useLayoutEffect(() => {
    if (!open) return
    active.current?.focus({ preventScroll: true })
    active.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [cursor, open])

  useEffect(() => {
    if (!open) return
    function dismiss(event: Event) {
      if (!root.current?.contains(event.target as Node)) setCursor(null)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])

  function close() {
    setCursor(null)
    trigger.current?.focus({ preventScroll: true })
  }

  function navigate(event: KeyboardEvent) {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const last = choices.length - 1
    switch (event.key) {
      case 'Escape':
        if (!open) return
        track('gallery_filter', {
          location: 'gallery',
          category: value.slug,
          method: 'escape',
          action: 'close',
        })
        close()
        break
      case 'ArrowDown':
        setCursor(cursor === null ? selected : (cursor + 1) % choices.length)
        break
      case 'ArrowUp':
        setCursor(cursor === null ? selected : (cursor + last) % choices.length)
        break
      case 'Home':
        setCursor(0)
        break
      case 'End':
        setCursor(last)
        break
      default: {
        if (event.key.length !== 1 || event.key === ' ') return
        const letter = event.key.toLocaleLowerCase('tr')
        for (let step = 1; step <= choices.length; step++) {
          const i = ((cursor ?? selected) + step) % choices.length
          if (choices[i].title.toLocaleLowerCase('tr').startsWith(letter)) {
            setCursor(i)
            break
          }
        }
      }
    }
    if (!open)
      track('gallery_filter', {
        location: 'gallery',
        category: value.slug,
        method: 'keyboard',
        action: 'open',
      })
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <div className={styles.filter} ref={root}>
      <button
        type="button"
        ref={trigger}
        data-umami-event="gallery_filter"
        data-umami-event-method="button"
        data-umami-event-location="gallery"
        data-umami-event-category={value.slug}
        data-umami-event-action={open ? 'close' : 'open'}
        aria-label={`Kategori, ${value.title}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setCursor(open ? null : selected)}
        onKeyDown={navigate}
        className={styles.trigger}
      >
        <span>{value.title}</span>
        <svg
          width="17"
          height="17"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="m4 8 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <motion.div
          id={id}
          role="listbox"
          aria-label="Kategori"
          className={styles.options}
          initial={reduced ? false : { opacity: 0, y: -5, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduced ? 0 : 0.16 }}
        >
          {choices.map((choice, i) => (
            <button
              key={choice.slug}
              type="button"
              role="option"
              data-umami-event="gallery_category"
              data-umami-event-location="gallery"
              data-umami-event-category={choice.slug}
              data-umami-event-previous={value.slug}
              ref={i === cursor ? active : undefined}
              tabIndex={i === cursor ? 0 : -1}
              aria-selected={i === selected}
              onKeyDown={navigate}
              onClick={() => {
                if (i !== selected) onChange(choice)
                close()
              }}
            >
              {choice.title}
              {i === selected && (
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 20 20"
                  fill="none"
                  strokeWidth="1.7"
                  stroke="currentColor"
                >
                  <path d="m3 10 5 5 9-10" />
                </svg>
              )}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  )
}
