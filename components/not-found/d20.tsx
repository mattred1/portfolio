'use client'
import { animate, useReducedMotion } from 'motion/react'
import type { AnimationPlaybackControls } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { NOT_FOUND_COPY, tierMessage } from './copy'

const ROLL_MS = 700
const FLICKER_MS = 60

function randomDie(): number {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    return (crypto.getRandomValues(new Uint32Array(1))[0] % 20) + 1
  }
  return Math.floor(Math.random() * 20) + 1
}

export function D20() {
  const reduceMotion = useReducedMotion()
  const [shown, setShown] = useState<number | null>(null)
  const [result, setResult] = useState<number | null>(null)
  const [isRolling, setIsRolling] = useState(false)
  const [rollId, setRollId] = useState(0)
  const rolling = useRef(false)
  const spinRef = useRef<HTMLSpanElement>(null)
  const flickerTimer = useRef<ReturnType<typeof setInterval> | null>(null)
  const controls = useRef<AnimationPlaybackControls | null>(null)

  useEffect(() => {
    return () => {
      if (flickerTimer.current) clearInterval(flickerTimer.current)
      controls.current?.stop()
    }
  }, [])

  function roll() {
    if (rolling.current) return
    const next = randomDie()

    if (reduceMotion || !spinRef.current) {
      setShown(next)
      setResult(next)
      setRollId((id) => id + 1)
      return
    }

    rolling.current = true
    setIsRolling(true)
    setResult(null)
    controls.current = animate(
      spinRef.current,
      { rotate: [0, 720], scale: [1, 1.12, 1] },
      { duration: ROLL_MS / 1000, ease: 'easeOut' },
    )
    flickerTimer.current = setInterval(() => setShown(randomDie()), FLICKER_MS)
    const settle = () => {
      if (flickerTimer.current) clearInterval(flickerTimer.current)
      flickerTimer.current = null
      setShown(next)
      setResult(next)
      setRollId((id) => id + 1)
      setIsRolling(false)
      rolling.current = false
    }
    controls.current.then(settle)
  }

  const crit = result === 20
  const fail = result === 1
  const ink = crit ? 'stroke-white dark:stroke-zinc-900' : 'stroke-current'
  const numberFill = crit ? 'fill-white dark:fill-zinc-900' : 'fill-current'

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={roll}
        aria-label={NOT_FOUND_COPY.dieLabel}
        className="-m-2 inline-flex [touch-action:manipulation] rounded-lg p-2 text-zinc-700 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 motion-reduce:transition-none dark:text-zinc-300 dark:hover:text-white dark:focus-visible:outline-zinc-100"
      >
        <span ref={spinRef} className="inline-flex">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className={`h-44 w-44 transition-[color,rotate] duration-300 motion-reduce:transition-none ${
              fail ? '-rotate-6 text-zinc-500' : ''
            }`}
            fill="none"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <polygon
              points="50,4 89.8,27 89.8,73 50,96 10.2,73 10.2,27"
              stroke="currentColor"
              className={crit ? 'fill-zinc-900 dark:fill-white' : ''}
            />
            <polygon
              points="50,24 72.5,63 27.5,63"
              className={ink}
              fill="none"
            />
            <path
              className={ink}
              d="M50 24L50 4M50 24L10.2 27M50 24L89.8 27M72.5 63L89.8 27M72.5 63L89.8 73M72.5 63L50 96M27.5 63L10.2 27M27.5 63L10.2 73M27.5 63L50 96"
            />
            <text
              x="50"
              y="56"
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              className={`font-display ${numberFill}`}
            >
              {shown ?? '?'}
            </text>
          </svg>
        </span>
      </button>
      <p
        role="status"
        className="mt-2 min-h-6 text-zinc-600 dark:text-zinc-400"
      >
        <span key={rollId}>
          {result === null
            ? isRolling
              ? ''
              : NOT_FOUND_COPY.hint
            : `${NOT_FOUND_COPY.rolled(result)} ${tierMessage(result)}`}
        </span>
      </p>
    </div>
  )
}
