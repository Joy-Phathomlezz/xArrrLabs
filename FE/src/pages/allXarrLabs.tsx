import { useNavigate } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import { useSidebar } from '../contexts/useSidebar';

function NotFound() {
  const navigate = useNavigate();
  const { isExpanded } = useSidebar();

  return (
    <>
      <main className={`fixed top-14 right-0 bottom-0 transition-all duration-300 font-cli
        ${isExpanded ? 'left-64' : 'left-0'}`}>
        <div className="p-6">
          <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[calc(100vh-7rem)]">
            {/* Main Content */}
            <div className="relative max-w-md w-full text-center space-y-8 bg-white/50 dark:bg-stone-800/50 backdrop-blur-sm rounded-2xl p-12 border border-gray-200/50 dark:border-stone-700/50">
              
              {/* Status */}
              <h1 className="text-6xl md:text-8xl text-gray-900 dark:text-stone-100 bg-gradient-to-r from-gray-800 via-gray-900 to-gray-700 dark:from-stone-200 dark:via-stone-100 dark:to-stone-300 bg-clip-text text-transparent mb-8">
                404
              </h1>

              {/* Message */}
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl text-gray-900 dark:text-stone-100">
                  Page Not Found
                </h2>
                <p className="text-lg text-gray-600 dark:text-stone-400">
                  The requested resource could not be located on this platform
                </p>
                <p className="text-sm text-gray-600 dark:text-stone-400">
                  This may be due to a mistyped URL or removed content
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => navigate('/')}
                  className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl font-medium transition-all transform hover:scale-105 shadow-lg bg-gray-100 hover:bg-gray-200 text-gray-900 dark:bg-stone-700 dark:hover:bg-stone-600 dark:text-stone-100 border border-gray-300/50 dark:border-stone-600/50"
                >
                  <Home size={20} />
                  Dashboard
                </button>
                <button
                  onClick={() => navigate('/labs')}
                  className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl font-medium transition-all transform hover:scale-105 shadow-lg bg-gray-200 hover:bg-gray-300 text-gray-900 dark:bg-stone-600 dark:hover:bg-stone-500 dark:text-stone-100 border border-gray-400/50 dark:border-stone-500/50"
                >
                  <Search size={20} />
                  Browse Labs
                </button>
              </div>

              {/* Additional Links */}
              <div className="text-xs text-gray-600 dark:text-stone-400 space-y-1 pt-4">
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
