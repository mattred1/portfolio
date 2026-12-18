'use client'
import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { TextLoop } from '@/components/ui/text-loop'

const TOPICS = [
  'frontend web development',
  'accessibility',
  'why your alt text is bad',
  'making yourself replaceable (on purpose)',
  'how to be a good team leader',
  'how to stay motivated to learn new things',
  <>why you need a &quot;how to work with me&quot; document</>,
  <>
    my favorite tabletop roleplaying game and why it&apos;s not Dungeons &amp;
    Dragons
  </>,
  'how to be the best cat parent',
  'the current WWE storyline',
]

export function RotatingTopics() {
  const [userPaused, setUserPaused] = useState(false)
  const [hovered, setHovered] = useState(false) // mouse over the phrase

  return (
    <div>
      <div className="flex items-center gap-1">
        <p className="font-display text-2xl font-bold text-black dark:text-white">
          Ask me about:
        </p>
        {/* Announced once as a static list instead of every rotation. */}
        <ul className="sr-only">
          {TOPICS.map((topic, i) => (
            <li key={i}>{topic}</li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={
            userPaused ? 'Play rotating topics' : 'Pause rotating topics'
          }
          className="flex size-7 items-center justify-center rounded text-zinc-500 hover:text-zinc-700 focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:outline-none dark:hover:text-zinc-200"
        >
          {userPaused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
      <div
        aria-hidden="true"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setHovered(false)}
      >
        <TextLoop
          interval={3}
          paused={userPaused || hovered}
          className="font-display text-xl font-medium text-zinc-500"
        >
          {TOPICS.map((topic, i) => (
            <span key={i}>{topic}</span>
          ))}
        </TextLoop>
      </div>
    </div>
  )
}
