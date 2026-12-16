import { DotField } from '@/components/hero/dot-field'
import { RotatingTopics } from '@/components/hero/rotating-topics'

export function Header() {
  return (
    <header className="relative isolate mb-8">
      <DotField />
      <h1 className="font-display pb-2 text-6xl font-bold text-black dark:text-white">
        Matt Redinger
      </h1>
      <RotatingTopics />
    </header>
  )
}
