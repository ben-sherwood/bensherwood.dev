export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-6 py-32">
        <p className="text-sm font-mono text-blue-600 dark:text-blue-400 mb-4 tracking-wide">
          Hello, I&apos;m
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
          Ben Sherwood
        </h1>
        <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
          Building intelligent applications with AI agents and modern web technology.
          Based in New Zealand.
        </p>
        <div className="mt-10 flex items-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}
