import { useEffect, useState } from 'react'
import { ScreenshotLightbox } from './ScreenshotLightbox'
import { ClaudeMdMapperModal } from './ClaudeMdMapperModal'

export function ProjectModal({ project, onClose }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const screenshots = project.screenshots ?? []

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape' && lightboxIndex === null && !searchOpen) onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, lightboxIndex, searchOpen])

  const openLightbox = i => setLightboxIndex(i)
  const closeLightbox = () => setLightboxIndex(null)
  const prevShot = () => setLightboxIndex(i => (i - 1 + screenshots.length) % screenshots.length)
  const nextShot = () => setLightboxIndex(i => (i + 1) % screenshots.length)

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="w-full max-w-2xl bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700"
          onClick={e => e.stopPropagation()}
        >
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900">
            <div className="flex items-center gap-2">
              {project.image && (
                <img src={project.image} alt="" className="w-5 h-5 rounded" />
              )}
              <span className="font-mono text-xs tracking-widest uppercase text-gray-500 dark:text-gray-400">
                {project.title}
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="font-mono text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors px-1"
            >
              {'[×]'}
            </button>
          </div>

          {/* Body */}
          <div className="p-8">
            {/* Description */}
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              {project.detail}
            </p>

            {/* Tags */}
            {project.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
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

            {/* Action links */}
            <div className="flex gap-3 flex-wrap">
              {project.interactive === 'claude-md-mapper' && (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="px-5 py-2.5 bg-blue-600 text-white text-sm font-mono hover:bg-blue-700 transition-colors"
                >
                  ./search
                </button>
              )}
              {screenshots.length > 0 && (
                <button
                  onClick={() => openLightbox(0)}
                  className="px-5 py-2.5 border border-gray-300 dark:border-gray-600 text-sm font-mono hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
                >
                  ./gallery
                </button>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 bg-blue-600 text-white text-sm font-mono hover:bg-blue-700 transition-colors"
                >
                  ./github
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 border border-gray-300 dark:border-gray-600 text-sm font-mono hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
                >
                  ./live demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {lightboxIndex !== null && (
        <ScreenshotLightbox
          screenshots={screenshots}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevShot}
          onNext={nextShot}
        />
      )}
      {searchOpen && (
        <ClaudeMdMapperModal onClose={() => setSearchOpen(false)} />
      )}
    </>
  )
}
