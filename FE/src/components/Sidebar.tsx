import { X, FlaskConical, FolderKanban, FileText, BookOpen, GraduationCap, Users, Code, StickyNote, User } from 'lucide-react';
import logo from '../assets/logo.png';
import { useSidebar } from '../contexts/useSidebar';
import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const { isExpanded, toggleSidebar } = useSidebar();
  const location = useLocation(); // To highlight active link

  const applications = [
    { name: 'Labs', icon: FlaskConical, path: '/labs' },
    { name: 'Projects', icon: FolderKanban, path: '/projects' },
    { name: 'Assignments', icon: FileText, path: '/assignments' },
    { name: 'Resources', icon: BookOpen, path: '/resources' },
  ];

  const navigation = [
    { name: 'Courses', icon: GraduationCap, path: '/courses' },
    { name: 'Cohort', icon: Users, path: '/cohort' },
    { name: 'Playgrounds', icon: Code, path: '/playgrounds' },
    { name: 'Notes', icon: StickyNote, path: '/notes' },
  ];

  const account = [
    { name: 'Account', icon: User, path: '/account' },
  ];

  return (
    <>
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-white-200 dark:bg-stone-800 border-r border-green-200 dark:border-green-700 z-30 transition-all duration-300 ease-in-out shadow-lg md:shadow-none
           ${!isExpanded ? '-translate-x-full' : 'translate-x-0'}`}
      >
        <div className="h-full flex flex-col overflow-y-auto">
          
          <button
            onClick={toggleSidebar}
            className="md:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-stone-700"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5 text-gray-700 dark:text-gray-200" />
          </button>

          <div className="p-4 border-b border-green-200 dark:border-green-700">
            <div className="flex items-center justify-center">
              <img 
                src={logo}
                alt="TezuLogo" 
                className="w-15 h-15 object-contain"
              />
            </div>
          </div>

          <div className="flex-1 py-4">
            {/* Applications section */}
            <div className="px-4 mb-6">
              <h3 className="text-xs font-cli text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Applications
              </h3>
              <nav className="space-y-1">
                {applications.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center px-3 py-2 text-sm font-cli rounded-lg transition-colors
                      ${location.pathname === item.path 
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
                        : 'text-gray-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
                      }`}
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Navigation section */}
            <div className="px-4 mb-6">
              <h3 className="text-xs font-cli text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Navigation
              </h3>
              <nav className="space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center px-3 py-2 text-sm font-cli rounded-lg transition-colors
                      ${location.pathname === item.path 
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-stone-700'
                      }`}
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Bottom section: Account */}
          <div className="px-4 py-4 border-t border-gray-200 dark:border-green-700">
            <h3 className="text-xs font-cli text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              Account
            </h3>
            <nav className="space-y-1">
              {account.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-3 py-2 text-sm font-cli rounded-lg transition-colors
                    ${location.pathname === item.path 
                      ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-stone-700'
                    }`}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
