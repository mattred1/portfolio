import { EMAIL, RESUME, SOCIAL_LINKS } from '@/data/contact'
import { AnimatedSection } from './animated'
import { CopyEmailButton } from './copy-email-button'
import { MagneticSocialLink } from './magnetic-social-link'

export function Contact() {
  return (
    <AnimatedSection>
      <h3 className="font-display mb-5 text-xl font-bold">Connect with me</h3>
      <p className="mb-5 text-zinc-600 dark:text-zinc-400">
        <a className="underline dark:text-zinc-300" href={`${RESUME}`}>
          {'Resume'}
        </a>{' '}
        and email:{' '}
        <a className="underline dark:text-zinc-300" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <CopyEmailButton email={EMAIL} />
      </p>
      <div className="flex flex-wrap items-center justify-start gap-3">
        {SOCIAL_LINKS.map((link) => (
          <MagneticSocialLink
            key={link.label}
            label={link.label}
            link={link.link}
          />
        ))}
      </div>
    </AnimatedSection>
  )
}
