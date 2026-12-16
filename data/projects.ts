export type Project = {
  name: string
  description: string
  link: string
  image: string
  id: string
}

export const PROJECTS: Project[] = [
  {
    name: 'My wedding',
    description:
      'I thought it would be fun to build my own wedding website as one of my first big projects! I was right. | Ft. Bootstrap',
    link: 'https://mattred1.github.io/wedding',
    image: 'https://mattredinger.com/imgs/wedding-big.jpg',
    id: 'project1',
  },
  {
    name: 'Spain trip',
    description:
      'I journaled throughout my 2019 Spain trip and wanted to share it with strangers. | Ft. Bootstrap',
    link: 'https://mattred1.github.io/itinerary',
    image: 'https://mattredinger.com/imgs/spain-big.jpg',
    id: 'project2',
  },
  {
    name: 'Museum of candy',
    description:
      "Just a fun Bootstrap site that doesn't look like a normal Bootstrap site. | Ft. Bootstrap",
    link: 'https://mattred1.github.io/study/unit7/13MuseumOfCandy/Final/index.html',
    image: 'https://mattredinger.com/imgs/candy-big.jpg',
    id: 'project3',
  },
  {
    name: 'Scorekeeper',
    description:
      "Have you ever wanted to keep score playing a friend in rock paper scissors? Me neither, but here's something to use in case it does. | Ft. Vanilla JS, Bulma",
    link: 'https://mattred1.github.io/study/unit16/scores.html',
    image: 'https://mattredinger.com/imgs/scores-big.jpg',
    id: 'project4',
  },
  {
    name: 'Random excuse generator',
    description:
      'Looking for an excuse to use to get out of going to that party? I got you. | Ft. Vanilla JS',
    link: 'https://mattred1.github.io/random-excuse-generator',
    image: 'https://mattredinger.com/imgs/excuse-big.jpg',
    id: 'project5',
  },
  {
    name: 'Todo list',
    description:
      'When you need to organize your tasks, like saving all wizard-kind | Ft. jQuery',
    link: 'https://mattred1.github.io/study/unit20/index.html',
    image: 'https://mattredinger.com/imgs/todo-list.jpg',
    id: 'project6',
  },
]
