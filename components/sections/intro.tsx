import { AnimatedSection } from './animated'

export function Intro() {
  return (
    <AnimatedSection>
      <div className="flex-1">
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Focused on creating intuitive and performant web experiences. Bridging
          the gap between design and development.
        </p>
      </div>
    </AnimatedSection>
  )
}
