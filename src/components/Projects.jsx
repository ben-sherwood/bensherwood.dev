import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-12">Projects</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map(project => (
            <article
              key={project.id}
              className="border border-gray-200 dark:border-gray-800 rounded-xl p-6 hover:border-gray-400 dark:hover:border-gray-600 transition-colors"
            >
              <h3 className="font-semibold mb-2">{project.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
              {project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
