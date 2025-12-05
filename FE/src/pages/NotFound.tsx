import { useNavigate } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import { useSidebar } from '../contexts/useSidebar';

function NotFound() {
  const navigate = useNavigate();
  const { isExpanded } = useSidebar();

  return (
    <>
      <main className={`fixed top-14 right-0 bottom-0 transition-all duration-300
        ${isExpanded ? 'left-64' : 'left-0'}`}>
        <div className="p-6">
          <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[calc(100vh-7rem)]">
            {/* Main Content */}
            <div className="relative max-w-md w-full text-center space-y-8 bg-white/50 dark:bg-stone-800/50 backdrop-blur-sm rounded-2xl p-12 border border-gray-200/50 dark:border-stone-700/50">
              
              {/* Status */}
              <h1 className="text-6xl md:text-8xl font-cli text-gray-900 dark:text-gray-100 bg-gradient-to-r from-gray-800 via-gray-900 to-gray-700 dark:from-gray-200 dark:via-gray-100 dark:to-gray-300 bg-clip-text text-transparent mb-8 tracking-wider">
                404
              </h1>

              {/* Message */}
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl font-cli text-gray-900 dark:text-gray-100 tracking-wider">
                  Page Not Found
                </h2>
                <p className="text-lg font-cli text-gray-600 dark:text-gray-400">
                  The requested resource could not be located on this platform
                </p>
                <p className="text-sm font-cli text-gray-600 dark:text-gray-400">
                  This may be due to a mistyped URL or removed content
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => navigate('/')}
                  className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl font-medium font-cli transition-all transform hover:scale-105 shadow-lg bg-gray-100 hover:bg-gray-200 text-gray-900 dark:bg-stone-700 dark:hover:bg-stone-600 dark:text-gray-100 border border-gray-300/50 dark:border-stone-600/50 tracking-wider"
                >
                  <Home size={20} />
                  Dashboard
                </button>
                <button
                  onClick={() => navigate('/labs')}
                  className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl font-medium font-cli transition-all transform hover:scale-105 shadow-lg bg-gray-200 hover:bg-gray-300 text-gray-900 dark:bg-stone-600 dark:hover:bg-stone-500 dark:text-gray-100 border border-gray-400/50 dark:border-stone-500/50 tracking-wider"
                >
                  <Search size={20} />
                  Labs
                </button>
              </div>

              {/* Additional Links */}
              <div className="text-xs font-cli text-gray-500 dark:text-gray-400 space-y-1 pt-4 uppercase tracking-wider">
                <p>Need help? Check the documentation or contact support</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default NotFound;
