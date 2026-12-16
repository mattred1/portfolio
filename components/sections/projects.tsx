import { PROJECTS } from '@/data/projects'
import { AnimatedSection } from './animated'
import { ProjectImage } from './project-image'

export function Projects() {
  return (
    <AnimatedSection>
      <h3 className="font-display mb-5 text-xl font-bold">Some Projects</h3>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {PROJECTS.map((project) => (
          <div key={project.name} className="space-y-2">
            <div className="rounded-2xl bg-zinc-50/40 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950/40 dark:ring-zinc-800/50">
              <ProjectImage src={project.image} />
            </div>
            <div className="px-1">
              <a
                className="font-base group font-[450] text-zinc-900 dark:text-zinc-50"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.name}
                <span className="bottom-0.5 left-0 h-[1px] w-full max-w-0 bg-zinc-900 transition-all duration-200 group-hover:max-w-full dark:bg-zinc-50"></span>
              </a>
              <p className="text-base text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  )
}
