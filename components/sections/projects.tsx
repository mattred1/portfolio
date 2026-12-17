import { PROJECTS, type Project } from '@/data/projects'
import { cn } from '@/lib/utils'
import { AnimatedSection } from './animated'
import { ProjectImage } from './project-image'

function ProjectText({ project }: { project: Project }) {
  return (
    <div className="mt-3 px-1 sm:mt-0">
      <div className="flex items-baseline justify-between gap-3">
        <h3>
          <a
            className="font-base group relative inline-block font-[450] text-zinc-900 dark:text-zinc-50"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.name}
            <span
              aria-hidden="true"
              className="absolute bottom-0.5 left-0 block h-px w-full max-w-0 bg-current transition-[max-width] duration-200 group-hover:max-w-full group-focus-visible:max-w-full motion-reduce:transition-none"
            ></span>
          </a>
        </h3>
        <span className="text-sm text-zinc-500 tabular-nums dark:text-zinc-400">
          {project.year}
        </span>
      </div>
      <p className="text-base text-zinc-600 dark:text-zinc-400">
        {project.description}
      </p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Projects() {
  const featured = PROJECTS.filter((p) => p.featured)

  return (
    <AnimatedSection>
      <h2 className="font-display mb-5 text-xl font-bold">Some Projects</h2>
      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
        {PROJECTS.map((project, index) => {
          const image = (
            <div className={project.featured ? 'sm:col-span-3' : undefined}>
              <ProjectImage project={project} priority={index === 0} />
            </div>
          )
          const text = (
            <div className={project.featured ? 'sm:col-span-2' : undefined}>
              <ProjectText project={project} />
            </div>
          )
          // Flipped cards put the text first in the DOM (text left, image
          // right on sm+); flex-col-reverse keeps image-then-text on mobile.
          const flipped =
            project.featured && featured.indexOf(project) % 2 === 1
          return (
            <li
              key={project.id}
              className={project.featured ? 'sm:col-span-2' : undefined}
            >
              <article
                className={
                  project.featured
                    ? cn(
                        'sm:grid sm:grid-cols-5 sm:items-center sm:gap-6',
                        flipped && 'flex flex-col-reverse',
                      )
                    : undefined
                }
              >
                {flipped ? text : image}
                {flipped ? image : text}
              </article>
            </li>
          )
        })}
      </ul>
    </AnimatedSection>
  )
}
