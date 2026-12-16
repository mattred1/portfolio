'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

type Status = 'idle' | 'copied' | 'failed'

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [nonce, setNonce] = useState(0)
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeout.current) clearTimeout(timeout.current)
    }
  }, [])

  function show(next: Status) {
    if (timeout.current) clearTimeout(timeout.current)
    setStatus(next)
    setNonce((n) => n + 1)
    timeout.current = setTimeout(() => setStatus('idle'), 2000)
  }

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(email)
      show('copied')
    } catch {
      show('failed')
    }
  }

  return (
    <span className="ml-1 inline-flex items-center align-middle">
      <button
        type="button"
        onClick={handleClick}
        aria-label="Copy email address"
        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-zinc-500 transition-colors duration-200 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:outline-zinc-400"
      >
        {status === 'copied' ? (
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
      <span
        role="status"
        aria-live="polite"
        className="ml-1 text-xs text-zinc-500 dark:text-zinc-400"
      >
        {status !== 'idle' && (
          <span key={nonce}>
            {status === 'copied' ? 'Copied' : "Couldn't copy"}
          </span>
        )}
      </span>
    </span>
  )
}
