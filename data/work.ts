export type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
}

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Brainrider @ Meta',
    title: 'CMS Web Developer',
    start: 'October 2022',
    end: 'Present',
    link: 'https://www.brainrider.com',
    id: 'work1',
  },
  {
    company: 'Legacy Research Group',
    title: 'Web Developer & Designer',
    start: 'August 2021',
    end: 'July 2022',
    link: 'https://www.linkedin.com/company/legacy-research-group',
    id: 'work2',
  },
  {
    company: 'Consilience',
    title: 'Senior Email Developer',
    start: 'June 2017',
    end: 'August 2021',
    link: 'https://www.linkedin.com/company/theagoracompanies',
    id: 'work3',
  },
]
