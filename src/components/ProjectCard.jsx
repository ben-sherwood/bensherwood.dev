import { useState, useEffect } from 'react'

export function ProjectCard({ project, onOpen }) {
  const [stats, setStats] = useState(null)
  const isInteractive = !!project.interactive
  const isClickable = !!project.detail || isInteractive
  const hasActions = project.detail || project.repoUrl || project.liveUrl || isInteractive

  useEffect(() => {
    if (!project.apiBase) return
    fetch(`${project.apiBase}/v1/stats`)
      .then(r => r.json())
      .then(setStats)
      .catch(() => {})
  }, [project.apiBase])

  return (
    <article
      className={`border border-gray-300 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors flex flex-col ${isClickable ? 'cursor-pointer' : ''}`}
      onClick={isClickable ? () => onOpen(project) : undefined}
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900">
        <span className="font-mono text-xs tracking-widest uppercase text-gray-500 dark:text-gray-400 select-none">
          project
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-mono font-bold text-base mb-3">{project.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1 mb-3">
          {project.description}
        </p>
        {stats && (
          <p className="font-mono text-xs text-gray-400 dark:text-gray-500 mb-4 select-none">
            {stats.repos_indexed} repos · {stats.files_indexed} files indexed
          </p>
        )}
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tags.map(tag => (
              <span
                key={tag}
                className="font-mono text-xs px-2 py-1 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {hasActions && (
          <div className="flex gap-4 pt-2 border-t border-gray-200 dark:border-gray-800">
            {isInteractive && (
              <span className="font-mono text-xs text-blue-600 dark:text-blue-400 select-none">
                ./search ↵
              </span>
            )}
            {project.detail && !isInteractive && (
              <span className="font-mono text-xs text-blue-600 dark:text-blue-400 select-none">
                ./view ↵
              </span>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={e => e.stopPropagation()}
                className="font-mono text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                ./github
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={e => e.stopPropagation()}
                className="font-mono text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                ./demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
