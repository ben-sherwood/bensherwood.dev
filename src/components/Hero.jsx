import { skills } from '../data/skills'

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center px-6 pt-16">
      <div className="max-w-5xl mx-auto w-full border border-gray-300 dark:border-gray-700">

        {/* Terminal title bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900">
          <span className="font-mono text-xs tracking-widest text-gray-500 dark:text-gray-400 uppercase select-none">
            bensherwood.dev
          </span>
          <div className="flex gap-1.5">
            <span className="w-3 h-3 border border-gray-400 dark:border-gray-600" />
            <span className="w-3 h-3 border border-gray-400 dark:border-gray-600" />
            <span className="w-3 h-3 border border-blue-500 bg-blue-600" />
          </div>
        </div>

        {/* Split content */}
        <div className="grid lg:grid-cols-2">

          {/* Left — intro */}
          <div className="p-10 border-b border-gray-300 dark:border-gray-700 lg:border-b-0 lg:border-r lg:border-gray-300 lg:dark:border-gray-700">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-blue-600 dark:text-blue-400 mb-8 select-none">
              Hello, I&apos;m
            </p>
            <h1 className="font-mono text-5xl sm:text-6xl font-bold leading-none mb-8">
              Ben Sherwood
              <span className="cursor-blink text-blue-600 dark:text-blue-400">_</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-10 max-w-sm">
              Building intelligent applications with AI agents and modern web technology.
              Based in New Zealand.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="px-5 py-2.5 bg-blue-600 text-white text-sm font-mono hover:bg-blue-700 transition-colors"
              >
                ./projects
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 border border-gray-300 dark:border-gray-600 text-sm font-mono text-gray-700 dark:text-gray-300 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                ./contact
              </a>
            </div>
          </div>

          {/* Right — skills */}
          <div className="p-10">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 mb-8 select-none">
              Skills
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {skills.map(skill => (
                <div key={skill} className="flex items-center gap-2 font-mono text-sm">
                  <span className="text-blue-600 dark:text-blue-400 select-none">—</span>
                  <span className="text-gray-800 dark:text-gray-200">{skill}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
