'use client'
import { useRef, useState, useEffect, useSyncExternalStore } from 'react'
import {
  motion,
  useSpring,
  useTransform,
  useReducedMotion,
  SpringOptions,
} from 'motion/react'
import { cn } from '@/lib/utils'

export type SpotlightProps = {
  className?: string
  size?: number
  springOptions?: SpringOptions
}

const HOVER_QUERY = '(hover: hover) and (pointer: fine)'

function subscribeToHoverCapability(onChange: () => void) {
  const mql = window.matchMedia(HOVER_QUERY)
  mql.addEventListener('change', onChange)
  return () => mql.removeEventListener('change', onChange)
}

const getHoverCapability = () => window.matchMedia(HOVER_QUERY).matches
const getServerHoverCapability = () => false

export function Spotlight({
  className,
  size = 200,
  springOptions = { bounce: 0 },
}: SpotlightProps) {
  const canHover = useSyncExternalStore(
    subscribeToHoverCapability,
    getHoverCapability,
    getServerHoverCapability,
  )
  const reducedMotion = useReducedMotion()
  const active = canHover && !reducedMotion

  const containerRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const mouseX = useSpring(0, springOptions)
  const mouseY = useSpring(0, springOptions)

  const spotlightLeft = useTransform(mouseX, (x) => `${x - size / 2}px`)
  const spotlightTop = useTransform(mouseY, (y) => `${y - size / 2}px`)

  useEffect(() => {
    if (!active) return
    const parent = containerRef.current?.parentElement
    if (!parent) return

    // The spotlight positions itself against, and is clipped by, its parent.
    parent.style.position = 'relative'
    parent.style.overflow = 'hidden'

    const handleMouseMove = (event: MouseEvent) => {
      const { left, top } = parent.getBoundingClientRect()
      mouseX.set(event.clientX - left)
      mouseY.set(event.clientY - top)
    }
    const handleMouseEnter = () => setIsHovered(true)
    const handleMouseLeave = () => setIsHovered(false)

    parent.addEventListener('mousemove', handleMouseMove)
    parent.addEventListener('mouseenter', handleMouseEnter)
    parent.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      parent.removeEventListener('mousemove', handleMouseMove)
      parent.removeEventListener('mouseenter', handleMouseEnter)
      parent.removeEventListener('mouseleave', handleMouseLeave)
      setIsHovered(false)
    }
  }, [active, mouseX, mouseY])

  if (!active) return null

  return (
    <motion.div
      ref={containerRef}
      className={cn(
        'pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops),transparent_80%)] blur-xl transition-opacity duration-200',
        'from-zinc-50 via-zinc-100 to-zinc-200',
        isHovered ? 'opacity-100' : 'opacity-0',
        className,
      )}
      style={{
        width: size,
        height: size,
        left: spotlightLeft,
        top: spotlightTop,
      }}
    />
  )
}
