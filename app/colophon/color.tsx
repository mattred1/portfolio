import { Placeholder } from './placeholder'

type Role = {
  name: string
  light: { token: string; chip: string }
  dark: { token: string; chip: string }
}

const ROLES: Role[] = [
  {
    name: 'Background',
    light: { token: 'white', chip: 'bg-white' },
    dark: { token: 'zinc-950', chip: 'bg-zinc-950' },
  },
  {
    name: 'Heading text',
    light: { token: 'black', chip: 'bg-black' },
    dark: { token: 'white', chip: 'bg-white' },
  },
  {
    name: 'Body text',
    light: { token: 'zinc-600', chip: 'bg-zinc-600' },
    dark: { token: 'zinc-400', chip: 'bg-zinc-400' },
  },
  {
    name: 'Secondary text',
    light: { token: 'zinc-500', chip: 'bg-zinc-500' },
    dark: { token: 'zinc-500', chip: 'bg-zinc-500' },
  },
  {
    name: 'Surface',
    light: { token: 'zinc-100', chip: 'bg-zinc-100' },
    dark: { token: 'zinc-800', chip: 'bg-zinc-800' },
  },
  {
    name: 'Rule',
    light: { token: 'zinc-100', chip: 'bg-zinc-100' },
    dark: { token: 'zinc-800', chip: 'bg-zinc-800' },
  },
]

function Chip({
  mode,
  token,
  chip,
}: {
  mode: string
  token: string
  chip: string
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        aria-hidden
        className={`size-8 shrink-0 rounded-md border border-zinc-300 dark:border-zinc-600 ${chip}`}
      />
      <span className="text-sm">
        <span className="sr-only">{mode}: </span>
        {token}
      </span>
    </div>
  )
}

export function Swatches() {
  return (
    <div>
      <div
        aria-hidden
        className="pb-2 text-sm text-zinc-600 sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-4 dark:text-zinc-400"
      >
        <div className="grid grid-cols-2 gap-x-8 sm:col-start-2">
          <span>Light</span>
          <span>Dark</span>
        </div>
      </div>
      <dl>
        {ROLES.map((role) => (
          <div
            key={role.name}
            className="border-t border-zinc-100 py-3 last:border-b sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-4 dark:border-zinc-800"
          >
            <dt className="text-sm text-zinc-600 sm:pt-1 dark:text-zinc-400">
              {role.name}
            </dt>
            <dd className="mt-2 grid grid-cols-2 gap-x-8 text-zinc-600 sm:mt-0 dark:text-zinc-400">
              <Chip mode="Light" {...role.light} />
              <Chip mode="Dark" {...role.dark} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 max-w-prose">
        <Placeholder>Placeholder: why this palette.</Placeholder>
      </p>
    </div>
  )
}
