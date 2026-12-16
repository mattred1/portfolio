'use client'
import { cn } from '@/lib/utils'
import { motion, Transition } from 'motion/react'
import { useState, useEffect, Children } from 'react'

export type TextLoopProps = {
  children: React.ReactNode[]
  className?: string
  /** Seconds each item stays visible. */
  interval?: number
  /** Stops advancing while true. Rotation also stops while the tab is hidden. */
  paused?: boolean
  transition?: Transition
}

type Position = { index: number; prev: number | null }

/**
 * Rotates through its children without ever shifting layout: every item is
 * stacked in the same grid cell, so the container is always as tall as the
 * tallest item at the current width. Only opacity/y change between items.
 */
export function TextLoop({
  children,
  className,
  interval = 2,
  paused = false,
  transition = { duration: 0.35, ease: 'easeOut' },
}: TextLoopProps) {
  const items = Children.toArray(children)
  const count = items.length
  const [{ index, prev }, setPosition] = useState<Position>({
    index: 0,
    prev: null,
  })
  const [tabHidden, setTabHidden] = useState(false)

  // Pause while the tab is hidden.
  useEffect(() => {
    const sync = () => setTabHidden(document.hidden)
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])

  // One timeout per index; re-arms after each change and on pause/resume.
  const running = !paused && !tabHidden && count > 1
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(
      () =>
        setPosition((p) => ({ index: (p.index + 1) % count, prev: p.index })),
      interval * 1000,
    )
    return () => clearTimeout(timer)
  }, [running, index, count, interval])

  return (
    <div className={cn('grid', className)}>
      {items.map((item, i) => {
        const state =
          i === index
            ? { opacity: 1, y: 0 }
            : i === prev
              ? { opacity: 0, y: -12 }
              : { opacity: 0, y: 12 }
        return (
          <motion.span
            key={i}
            className="pointer-events-none block [grid-area:1/1]"
            initial={false}
            animate={state}
            transition={transition}
          >
            {item}
          </motion.span>
        )
      })}
    </div>
  )
}
