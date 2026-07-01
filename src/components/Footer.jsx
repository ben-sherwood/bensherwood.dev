export function Footer() {
  return (
    <footer className="py-8 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-6 text-sm text-gray-500 dark:text-gray-400">
        &copy; {new Date().getFullYear()} Ben Sherwood
      </div>
    </footer>
  )
}
