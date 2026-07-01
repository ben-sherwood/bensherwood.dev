import { useState } from 'react'
import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'

export function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section id="projects" className="py-24 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 mb-3 select-none">
          Projects
        </p>
        <div className="w-8 border-t border-gray-300 dark:border-gray-600 mb-12" />
        <div className="grid sm:grid-cols-2 gap-4">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} onOpen={setActive} />
          ))}
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}
