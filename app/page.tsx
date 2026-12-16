import { AnimatedMain } from '@/components/sections/animated'
import { Intro } from '@/components/sections/intro'
import { Projects } from '@/components/sections/projects'
import { Work } from '@/components/sections/work'
import { Contact } from '@/components/sections/contact'

export default function Personal() {
  return (
    <AnimatedMain>
      <Intro />
      <Projects />
      <Work />
      <Contact />
    </AnimatedMain>
  )
}
