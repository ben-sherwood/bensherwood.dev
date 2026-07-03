import { Analytics } from '@vercel/analytics/react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useTheme } from './hooks/useTheme'

export function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <main>
        <Hero />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </div>
  )
}
