import { ThemeToggle } from './ThemeToggle';
import { PanelLeftClose } from 'lucide-react';
import { useSidebar } from '../contexts/useSidebar';

function Navbar() {

   const { isExpanded, toggleSidebar } = useSidebar();
      
  return (
    <>
     <nav className={`fixed top-0 h-14 bg-Emerald-200 dark:bg-stone-900 border-b border-stone-200 dark:border-green-700 z-40 shadow-sm transition-all duration-300
      ${isExpanded ? 'left-64 right-0 md:left-64' : 'left-0 right-0'}`}>
          <div className="h-full flex items-center justify-between px-4">
            
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-stone-700 transition-colors"
              aria-label="Toggle sidebar"
            >
              <PanelLeftClose className="w-6 h-6 text-gray-700 dark:text-stone-200" />
            </button>

            {/* Center: Studio */}
            <h1 className="text-xl font-cli text-gray-900 dark:text-white">Studio</h1>

            {/* Right: Dark mode toggle */}
            <ThemeToggle />
          </div>
        </nav>
    </>
  )
}

export default Navbar