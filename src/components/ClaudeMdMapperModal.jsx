import { useState, useEffect, useRef } from 'react'
import { FileDetailModal } from './FileDetailModal'

const API = 'https://claude-md-mapper-api.onrender.com'

export function ClaudeMdMapperModal({ onClose }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [total, setTotal] = useState(null)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState(false)
  const [stats, setStats] = useState(null)
  const [activeFile, setActiveFile] = useState(null)
  const debounceRef = useRef(null)

  useEffect(() => {
    fetch(`${API}/v1/stats`)
      .then(r => r.json())
      .then(setStats)
      .catch(() => {})
  }, [])

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape' && !activeFile) onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, activeFile])

  const handleSearch = e => {
    const q = e.target.value
    setQuery(q)
    setError(false)
    clearTimeout(debounceRef.current)
    if (!q.trim()) { setResults([]); setTotal(null); return }
    debounceRef.current = setTimeout(async () => {
      setSearching(true)
      try {
        const res = await fetch(`${API}/v1/search?q=${encodeURIComponent(q)}&limit=20`)
        if (!res.ok) throw new Error()
        const data = await res.json()
        setResults(data.results)
        setTotal(data.total)
      } catch {
        setError(true)
        setResults([])
        setTotal(null)
      }
      setSearching(false)
    }, 300)
  }

  return (
    <>
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="w-full max-w-2xl bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 flex flex-col max-h-[85vh]"
          onClick={e => e.stopPropagation()}
        >
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 shrink-0">
            <span className="font-mono text-xs tracking-widest uppercase text-gray-500 dark:text-gray-400 select-none">
              claude-md-mapper — search
            </span>
            <button
              onClick={onClose}
              aria-label="Close"
              className="font-mono text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors px-1"
            >
              {'[×]'}
            </button>
          </div>

          {/* Search */}
          <div className="px-6 pt-5 pb-4 shrink-0">
            {stats && (
              <p className="font-mono text-xs text-gray-400 dark:text-gray-500 mb-3 select-none">
                {stats.repos_indexed} repos · {stats.files_indexed} CLAUDE.md files indexed
              </p>
            )}
            <input
              type="text"
              placeholder="search CLAUDE.md files..."
              value={query}
              onChange={handleSearch}
              autoFocus
              className="w-full px-4 py-2.5 bg-transparent border border-gray-300 dark:border-gray-700 text-sm font-mono focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors"
            />
            <p className="font-mono text-xs mt-2 select-none min-h-[1rem]">
              {searching && <span className="text-gray-400 dark:text-gray-500">searching...</span>}
              {!searching && error && <span className="text-red-500 dark:text-red-400">could not reach API — service may be starting up, try again.</span>}
              {!searching && !error && total !== null && <span className="text-gray-400 dark:text-gray-500">{total} result{total !== 1 ? 's' : ''}</span>}
            </p>
          </div>

          {/* Results */}
          <div className="overflow-y-auto flex-1 border-t border-gray-200 dark:border-gray-800">
            {results.map(({ repo, file }) => (
              <button
                key={file.id}
                onClick={() => setActiveFile({ repo, file })}
                className="w-full text-left px-6 py-4 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-sm font-bold text-gray-900 dark:text-gray-100 truncate mr-3">
                    {repo.full_name}
                  </span>
                  <span className="font-mono text-xs text-gray-400 dark:text-gray-500 shrink-0">
                    ★ {repo.stars.toLocaleString()}
                  </span>
                </div>
                <span className="font-mono text-xs text-blue-600 dark:text-blue-400 block mb-1">
                  {file.path}
                </span>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                  {file.snippet}
                </p>
              </button>
            ))}
            {query && !searching && !error && total === 0 && (
              <p className="px-6 py-8 font-mono text-xs text-gray-400 dark:text-gray-500 text-center select-none">
                no results.
              </p>
            )}
          </div>
        </div>
      </div>

      {activeFile && (
        <FileDetailModal
          repo={activeFile.repo}
          file={activeFile.file}
          onClose={() => setActiveFile(null)}
        />
      )}
    </>
  )
}
