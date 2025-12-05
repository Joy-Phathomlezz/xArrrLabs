import { useNavigate } from 'react-router-dom';
import { CheckCircle, Home, BookOpen, Send } from 'lucide-react';
import { useSidebar } from '../contexts/useSidebar';

function ThankYou() {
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
              
              {/* Success Icon */}
              <div className="flex justify-center mb-8">
                <CheckCircle 
                  className="text-emerald-500 dark:text-emerald-400"
                  size={80}
                  strokeWidth={1.5}
                />
              </div>

              {/* Thank You Message */}
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl font-cli font-bold text-gray-900 dark:text-gray-100 tracking-wider">
                  Thank You
                </h1>
                <p className="text-lg font-cli text-gray-600 dark:text-gray-400">
                  You have successfully completed the lab session
                </p>
                <p className="text-sm font-cli text-gray-600 dark:text-gray-400">
                  Your progress has been saved and all resources have been cleaned up
                </p>
              </div>

              {/* Feedback Section */}
              <div className="space-y-4">
                <p className="text-sm font-cli text-gray-600 dark:text-gray-400 tracking-wider uppercase">
                  Help us improve
                </p>
                <div className="relative">
                  <textarea
                    className="w-full p-4 pr-12 rounded-xl font-cli text-sm bg-gray-50 dark:bg-stone-800/50 border border-gray-200/50 dark:border-stone-700/50 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none h-24 placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                    placeholder="What did you think of this lab? Any suggestions?"
                  />
                  <Send className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none" size={18} />
                </div>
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
                  <BookOpen size={20} />
                  Labs
                </button>
              </div>

              {/* Footer Message */}
              <div className="text-xs font-cli text-gray-500 dark:text-gray-400 space-y-1 pt-4 uppercase tracking-wider border-t border-gray-200/50 dark:border-stone-700/50 pt-6">
                <p>Keep learning and exploring</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default ThankYou;
