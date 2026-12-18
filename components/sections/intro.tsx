import { AnimatedSection } from './animated'

export function Intro() {
  return (
    <AnimatedSection>
      <div className="flex-1">
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          I build pages for WhatsApp Business, plus the tools that let everyone
          else build their own, including an AI agent that nags people about alt
          text. Yes, I&apos;m automating myself out of a job. It&apos;s going
          great.
        </p>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          Frontend developer at Brainrider on assignment at Meta.
        </p>
      </div>
    </AnimatedSection>
  )
}
