import { skills } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-12">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map(skill => (
            <span
              key={skill}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-mono"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
