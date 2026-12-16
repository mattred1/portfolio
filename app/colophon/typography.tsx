import { cn } from '@/lib/utils'
import { Placeholder } from './placeholder'

const WEIGHTS: { label: string; className: string }[] = [
  { label: '300', className: 'font-light' },
  { label: '400', className: 'font-normal' },
  { label: '700', className: 'font-bold' },
  { label: '900', className: 'font-black' },
]

const ALPHABET = 'Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm'
const NUMERALS = 'Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789'

function Specimen({
  name,
  role,
  glyphClassName,
  children,
}: {
  name: string
  role: string
  glyphClassName?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 border-t border-zinc-100 py-6 sm:flex-row sm:items-center sm:gap-8 dark:border-zinc-800">
      <div
        aria-hidden
        className={cn(
          'w-40 shrink-0 text-6xl leading-none text-black sm:text-7xl dark:text-white',
          glyphClassName,
        )}
      >
        Aa
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-black dark:text-white">{name}</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{role}</p>
        <div className="mt-3 text-zinc-600 dark:text-zinc-400">{children}</div>
      </div>
    </div>
  )
}

export function TypeSpecimen() {
  return (
    <div>
      <Specimen name="Antic Slab" role="Headings" glyphClassName="font-display">
        <p className="font-display">{ALPHABET}</p>
        <p className="font-display">{NUMERALS}</p>
      </Specimen>
      <div className="border-b border-zinc-100 dark:border-zinc-800">
        <Specimen
          name="Nunito Sans"
          role="Body text, variable weight 200 to 1000"
        >
          <ul className="space-y-1">
            {WEIGHTS.map((w) => (
              <li key={w.label} className={w.className}>
                {ALPHABET}{' '}
                <span className="text-zinc-600 dark:text-zinc-400">
                  {w.label}
                </span>
              </li>
            ))}
          </ul>
        </Specimen>
      </div>
      <p className="mt-4 max-w-prose">
        <Placeholder>Placeholder: why these typefaces.</Placeholder>
      </p>
    </div>
  )
}
