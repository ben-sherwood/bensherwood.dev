import { useState } from 'react'

const ENDPOINT = 'https://formspree.io/f/mvzjwzdd'

export function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  const handleChange = e => setFields(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    if (honeypot) return // bot filled the hidden field — silently discard

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      setStatus(res.ok ? 'success' : 'error')
      if (res.ok) setFields({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full px-4 py-2.5 bg-transparent border border-gray-300 dark:border-gray-700 text-sm font-mono focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors'

  const labelClass =
    'block font-mono text-xs tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 mb-2 select-none'

  const statusMessages = {
    sending: 'sending...',
    success: 'message sent.',
    error:   'something went wrong — please try again.',
  }

  return (
    <section id="contact" className="py-24 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-6">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 mb-3 select-none">
          Contact
        </p>
        <div className="w-8 border-t border-gray-300 dark:border-gray-600 mb-12" />

        <form onSubmit={handleSubmit} className="max-w-lg space-y-6">

          {/* Honeypot — hidden from humans, bots fill it in */}
          <input
            type="text"
            name="_gotcha"
            value={honeypot}
            onChange={e => setHoneypot(e.target.value)}
            style={{ display: 'none' }}
            tabIndex="-1"
            autoComplete="off"
            aria-hidden="true"
          />

          <div>
            <label htmlFor="name" className={labelClass}>Name</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={fields.name}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={fields.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="message" className={labelClass}>Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={fields.message}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div className="flex items-center gap-6">
            <button
              type="submit"
              disabled={status === 'sending' || status === 'success'}
              className="px-5 py-2.5 bg-blue-600 text-white text-sm font-mono hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ./send
            </button>
            {status && (
              <p className={`font-mono text-xs ${status === 'error' ? 'text-red-500 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}`}>
                {statusMessages[status]}
              </p>
            )}
          </div>

        </form>
      </div>
    </section>
  )
}
