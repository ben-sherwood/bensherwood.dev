import { useEffect } from 'react'

export function ScreenshotLightbox({ screenshots, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700"
        onClick={e => e.stopPropagation()}
      >
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900">
          <span className="font-mono text-xs tracking-widest uppercase text-gray-500 dark:text-gray-400 select-none">
            screenshot — {index + 1} / {screenshots.length}
          </span>
          <button
            onClick={onClose}
            aria-label="Close"
            className="font-mono text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors px-1"
          >
            {'[×]'}
          </button>
        </div>

        {/* Image */}
        <div className="p-4 pb-3">
          <img
            src={screenshots[index]}
            alt={`Screenshot ${index + 1}`}
            className="w-full max-h-[70vh] object-contain"
          />
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-4 pb-4">
          <button
            onClick={onPrev}
            aria-label="Previous screenshot"
            className="font-mono text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 border border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 transition-colors px-3 py-2"
          >
            {'[←]'}
          </button>
          <button
            onClick={onNext}
            aria-label="Next screenshot"
            className="font-mono text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 border border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 transition-colors px-3 py-2"
          >
            {'[→]'}
          </button>
        </div>
      </div>
    </div>
  )
}
