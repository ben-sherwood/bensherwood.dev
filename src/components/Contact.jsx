import { useState } from 'react'

export function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = e => setFields(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // TODO before go-live: replace with Formspree or EmailJS endpoint
    // so ben.sherwood0@gmail.com is never exposed in the client bundle.
    setStatus('Form submission not yet wired up.')
  }

  const inputClass =
    'w-full px-4 py-2.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors'

  return (
    <section id="contact" className="py-24 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-4">Contact</h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-10">
          Interested in working together? Send me a message.
        </p>
        <form onSubmit={handleSubmit} className="max-w-lg space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1.5">
              Name
            </label>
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
            <label htmlFor="email" className="block text-sm font-medium mb-1.5">
              Email
            </label>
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
            <label htmlFor="message" className="block text-sm font-medium mb-1.5">
              Message
            </label>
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
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Send message
          </button>
          {status && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{status}</p>
          )}
        </form>
      </div>
    </section>
  )
}
