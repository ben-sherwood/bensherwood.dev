import { useEffect, useState } from 'react'

const API = 'https://claude-md-mapper-api.onrender.com'

export function FileDetailModal({ repo, file, onClose }) {
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API}/v1/files/${file.id}`)
      .then(r => r.json())
      .then(data => { setContent(data.content); setLoading(false) })
      .catch(() => setLoading(false))
  }, [file.id])

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 flex flex-col max-h-[85vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 shrink-0">
          <span className="font-mono text-xs text-gray-500 dark:text-gray-400 truncate mr-4">
            {repo.full_name}/{file.path}
          </span>
          <button
            onClick={onClose}
            aria-label="Close"
            className="font-mono text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors px-1 shrink-0"
          >
            {'[×]'}
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 p-6">
          {loading && (
            <p className="font-mono text-xs text-gray-400 dark:text-gray-500 select-none">loading...</p>
          )}
          {!loading && content && (
            <pre className="font-mono text-xs text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap break-words">
              {content}
            </pre>
          )}
          {!loading && !content && (
            <p className="font-mono text-xs text-gray-400 dark:text-gray-500 select-none">could not load file.</p>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 shrink-0">
          <a
            href={file.html_url}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-blue-600 dark:text-blue-400 hover:underline"
          >
            ./view on github ↗
          </a>
        </div>
      </div>
    </div>
  )
}
