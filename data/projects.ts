import manifest from '@/public/projects/manifest.json'

export type ProjectImageSlug = keyof typeof manifest

export type ProjectImageMeta = {
  width: number
  height: number
  widths: number[]
  fallback: { file: string; width: number }
  blurDataURL: string
}

export const PROJECT_IMAGES: Record<ProjectImageSlug, ProjectImageMeta> =
  manifest

export type Project = {
  name: string
  description: string
  link: string
  id: string
  image: ProjectImageSlug
  alt: string
  stack: string[]
  year: number
  featured?: boolean
}

export const PROJECTS: Project[] = [
  {
    name: 'My wedding',
    description:
      'I thought it would be fun to build my own wedding website as one of my first big projects! I was right.',
    link: 'https://mattred1.github.io/wedding',
    id: 'project1',
    image: 'wedding',
    alt: 'Wedding website hero: a couple embracing on the steps of a glass-domed Victorian conservatory, with “Mary & Matt” and “May 19th, 2018” set over the photo in large teal serif type.',
    stack: ['Bootstrap'],
    year: 2017,
    featured: true,
  },
  {
    name: 'Spain trip',
    description:
      'I journaled throughout my 2019 Spain trip and wanted to share it with strangers.',
    link: 'https://mattred1.github.io/itinerary',
    id: 'project2',
    image: 'spain',
    alt: 'Travel journal page: an orange sidebar with a circular photo of the Sagrada Família and a list of dates from April 6th to 13th, beside a journal entry titled “DC → Barcelona: Flying through timezones is weird”.',
    stack: ['Bootstrap'],
    year: 2019,
    featured: true,
  },
  {
    name: 'Museum of candy',
    description:
      "Just a fun Bootstrap site that doesn't look like a normal Bootstrap site.",
    link: 'https://mattred1.github.io/study/unit7/13MuseumOfCandy/Final/index.html',
    id: 'project3',
    image: 'candy',
    alt: 'Landing page split into pastel panels: “MUSEUM/OF/CANDY” repeated down a pink panel in thin white type, and a pink-gloved hand holding a frosted donut against a light blue panel.',
    stack: ['Bootstrap'],
    year: 2020,
  },
  {
    name: 'Scorekeeper',
    description:
      "Have you ever wanted to keep score playing a friend in rock paper scissors? Me neither, but here's something to use in case it does.",
    link: 'https://mattred1.github.io/study/unit16/scores.html',
    id: 'project4',
    image: 'scorekeeper',
    alt: 'Scorekeeper app card showing a “0 to 0” score, a “Playing to 5” dropdown, and green, blue and red buttons for “+1 Player One”, “+1 Player Two” and “Reset”.',
    stack: ['Vanilla JS', 'Bulma'],
    year: 2020,
  },
  {
    name: 'Random excuse generator',
    description:
      'Looking for an excuse to use to get out of going to that party? I got you.',
    link: 'https://mattred1.github.io/random-excuse-generator',
    id: 'project5',
    image: 'excuse',
    alt: "Minimal white page titled “Random Excuse Generator” with the line “Sorry, I can't right now because…” and a “Generate excuse” button.",
    stack: ['Vanilla JS'],
    year: 2020,
  },
  {
    name: 'Todo list',
    description:
      'When you need to organize your tasks, like saving all wizard-kind',
    link: 'https://mattred1.github.io/study/unit20/index.html',
    id: 'project6',
    image: 'todo',
    alt: 'To-do list widget with a blue “TO-DO LIST” header and plus button, an “Add New Todo” field, and three items: “Visit Hagrid”, “Get Hermione to help with homework” and “Do wizard stuff”, on a magenta gradient background.',
    stack: ['jQuery'],
    year: 2020,
  },
]
