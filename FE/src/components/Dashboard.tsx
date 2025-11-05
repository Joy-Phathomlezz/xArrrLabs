import { useSidebar } from '../contexts/useSidebar'

function Dashboard() {

  const { isExpanded } = useSidebar();

  return (
    <>
    <main className={`fixed top-14 right-0 bottom-0 transition-all duration-300
      ${isExpanded ? 'left-64' : 'left-0'}`}>
          <div className="p-6">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-cli text-gray-900 dark:text-white mb-4">Welcome to Studio</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                This is your main content area. The sidebar collapses on mobile and remains visible on desktop screens.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div
                    key={item}
                    className="bg-white dark:bg-stone-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700"
                  >
                    <h3 className="text-lg font-cli text-gray-900 dark:text-white mb-2">
                      Card {item}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Sample content demonstrating the responsive layout with proper spacing and dark mode support.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
    </>
  )
}

export default Dashboard