'use client'
import { XIcon } from 'lucide-react'
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogContainer,
} from '@/components/ui/morphing-dialog'
import { PROJECT_IMAGES, type Project } from '@/data/projects'

const CARD_SIZES = {
  featured: '(min-width: 640px) 440px, 100vw',
  normal: '(min-width: 640px) 356px, 100vw',
}
const DIALOG_SIZES = '(min-width: 768px) 90vw, 100vw'

// Next-style blurred backdrop: the tiny webp scaled up behind the image.
// The opaque <img> paints over it once decoded.
function blurBackground(blurDataURL: string, width: number, height: number) {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>` +
    `<filter id='b' color-interpolation-filters='sRGB'>` +
    `<feGaussianBlur stdDeviation='20'/>` +
    `<feColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/>` +
    `<feFlood x='0' y='0' width='100%' height='100%'/>` +
    `<feComposite operator='out' in='s'/>` +
    `<feComposite in2='SourceGraphic'/>` +
    `<feGaussianBlur stdDeviation='20'/></filter>` +
    `<image width='100%' height='100%' x='0' y='0' preserveAspectRatio='none' ` +
    `style='filter: url(#b);' href='${blurDataURL}'/></svg>`
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`
}

type PictureProps = {
  slug: Project['image']
  alt: string
  sizes: string
  className?: string
  loading?: 'eager' | 'lazy'
  blur?: boolean
  style?: React.CSSProperties
}

function Picture({
  slug,
  alt,
  sizes,
  className,
  loading = 'lazy',
  blur = false,
  style,
}: PictureProps) {
  const { width, height, widths, fallback, blurDataURL } = PROJECT_IMAGES[slug]
  const srcSet = (ext: string) =>
    widths.map((w) => `/projects/${slug}-${w}.${ext} ${w}w`).join(', ')

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={`/projects/${fallback.file}`}
        width={width}
        height={height}
        alt={alt}
        decoding="async"
        loading={loading}
        className={className}
        style={
          blur
            ? {
                backgroundImage: blurBackground(blurDataURL, width, height),
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                ...style,
              }
            : style
        }
      />
    </picture>
  )
}

type ProjectImageProps = {
  project: Project
  priority?: boolean
}

export function ProjectImage({ project, priority = false }: ProjectImageProps) {
  const { name, image, alt, featured } = project
  const { width: dialogWidth, height: dialogHeight } = PROJECT_IMAGES[image]

  return (
    <MorphingDialog
      transition={{
        type: 'spring',
        bounce: 0,
        duration: 0.3,
      }}
    >
      <MorphingDialogTrigger
        aria-label={`Enlarge screenshot of ${name}`}
        className="group cursor-zoom-in rounded-2xl bg-zinc-50/40 p-1 ring-1 ring-zinc-200/50 transition-shadow ring-inset hover:ring-zinc-300 focus-visible:ring-zinc-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 motion-reduce:transition-none dark:bg-zinc-950/40 dark:ring-zinc-800/50 dark:hover:ring-zinc-700 dark:focus-visible:ring-zinc-700 dark:focus-visible:outline-zinc-100"
      >
        <Picture
          slug={image}
          alt={alt}
          sizes={featured ? CARD_SIZES.featured : CARD_SIZES.normal}
          loading={priority ? 'eager' : 'lazy'}
          blur
          className="aspect-[3/2] w-full rounded-xl object-cover object-top motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:-translate-y-0.5"
        />
      </MorphingDialogTrigger>
      <MorphingDialogContainer aria-label={`Screenshot of ${name}`}>
        <MorphingDialogContent className="rounded-2xl bg-zinc-50 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950 dark:ring-zinc-800/50">
          <Picture
            slug={image}
            alt={alt}
            sizes={DIALOG_SIZES}
            loading="eager"
            style={{
              width: `min(92vw, 1200px, calc(85vh * ${dialogWidth} / ${dialogHeight}))`,
            }}
            className="h-auto rounded-xl object-contain"
          />
        </MorphingDialogContent>
        <MorphingDialogClose
          aria-label="Close screenshot"
          className="fixed top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white text-zinc-700 ring-1 ring-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-800 dark:focus-visible:outline-zinc-100"
          variants={{
            initial: { opacity: 0 },
            animate: {
              opacity: 1,
              transition: { delay: 0.3, duration: 0.1 },
            },
            exit: { opacity: 0, transition: { duration: 0 } },
          }}
        >
          <XIcon className="h-5 w-5" aria-hidden="true" />
        </MorphingDialogClose>
      </MorphingDialogContainer>
    </MorphingDialog>
  )
}
