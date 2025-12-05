import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, BookOpen, Zap, Play } from 'lucide-react';
import { useSidebar } from '../../contexts/useSidebar';

interface Lab {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  tags: string[];
}

function PythonLabs() {
  const { isExpanded } = useSidebar();
  const navigate = useNavigate();

  const pythonLabsData: Lab[] = [
    {
      id:'python-basic-syntax',
      title: 'Lab: Basic Syntax',
      description: 'Master the essential python basic syntax for navigation and file management',
      level: 'Beginner',
      duration: '30 mins',
      tags: ['#syntax', '#python', '#data']
    },
    {
      id:'python-variables',
      title: 'Lab: Variables',
      description: 'Master the essential python variables for navigation and file management',
      level: 'Beginner',
      duration: '30 mins',
      tags: ['#variables', '#python', '#data']
    },
    { 
      id: 'Python-Lists', 
      title: 'Python Lists', 
      description: 'Master the essential python lists for navigation and file management',
      level: 'Beginner',
      duration: '45 mins',
      tags: ['#lists', '#python', '#data']
    },
    {
      id:'python-data-types',
      title: 'Lab: Data Types',
      description: 'Master the essential python data types for navigation and file management',
      level: 'Beginner',
      duration: '30 mins',
      tags: ['#data-types', '#python', '#data']
    },
    { 
      id: 'Python-Lists', 
      title: 'Lab: Nested Lists (2D)', 
      description: 'Master the essential python dictionaries for navigation and file management',
      level: 'Beginner',
      duration: '30 mins',
      tags: ['#lists', '#2D', '#data']
    },{
        id:'python-operators',
        title: 'Lab: Operators',
        description: 'Master the essential python operators for navigation and file management',
        level: 'Beginner',
        duration: '30 mins',
        tags: ['#operators', '#python', '#data']
    },{
        id:'python-loops',
        title: 'Lab: Loops',
        description: 'Master the essential python loops for navigation and file management',
        level: 'Beginner',
        duration: '30 mins',
        tags: ['#loops', '#python', '#data']
    },{
        id:'python-conditionals',
        title: 'Lab: Conditionals',
        description: 'Master the essential python conditionals for navigation and file management',
        level: 'Beginner',
        duration: '30 mins',
        tags: ['#conditionals', '#python', '#data']
    },
    
    { 
      id: 'python-tuples', 
      title: 'Lab: Tuples', 
      description: 'Master the essential python tuples for navigation and file management',
      level: 'Beginner',
      duration: '30 mins',
      tags: ['#tuples', '#python', '#data']
    },
    { 
        id: 'python Dictionaries', 
        title: 'Lab: Dictionaries', 
        description: 'Master the essential python dictionaries for navigation and file management',
        level: 'Intermediate',
        duration: '30 mins',
        tags: ['#dictionaries', '#python', '#data']
      },
      { 
        id: 'python Sets', 
        title: 'Lab: Sets', 
        description: 'Master the essential python sets for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#sets', '#python', '#data']
      },
      {
        id:'heap_queue',
        title: 'Lab: Heap and Queue',
        description: 'Master the essential python heap and queue for navigation and file management',
        level: 'Intermediate',
        duration: '30 mins',
        tags: ['#heap', '#queue', '#python', '#data']
      },
      {
        id:'collections',
        title: 'Lab: Collections',
        description: 'Master the essential python collections for navigation and file management',
        level: 'Intermediate',
        duration: '30 mins',
        tags: ['#collections', '#python', '#data']
      },
      { 
        id: 'python Functions', 
        title: 'Lab: Functions', 
        description: 'Master the essential python functions for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#functions', '#python', '#data']
      },
      { 
        id: 'python Classes', 
        title: 'Lab: Classes', 
        description: 'Master the essential python classes for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#classes', '#python', '#data']
      },
      { 
        id: 'python Inheritance', 
        title: 'Lab: Inheritance', 
        description: 'Master the essential python inheritance for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#inheritance', '#python', '#data']
      },
      { 
        id: 'python Polymorphism', 
        title: 'Lab: Polymorphism', 
        description: 'Master the essential python polymorphism for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#polymorphism', '#python', '#data']
      },
      { 
        id: 'python Encapsulation', 
        title: 'Lab: Encapsulation', 
        description: 'Master the essential python encapsulation for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#encapsulation', '#python', '#data']
      },
      { 
        id: 'python Abstraction', 
        title: 'Lab: Abstraction', 
        description: 'Master the essential python abstraction for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#abstraction', '#python', '#data']
      },{
        id: 'python Modules', 
        title: 'Lab: Modules', 
        description: 'Master the essential python modules for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#modules', '#python', '#data']
      },{
        id: 'python Packages', 
        title: 'Lab: Packages', 
        description: 'Master the essential python packages for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#packages', '#python', '#data']
      },{
        id: 'python Decorators', 
        title: 'Lab: Decorators', 
        description: 'Master the essential python decorators for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#decorators', '#python', '#data']
      },
      {
        id: 'python Iterators', 
        title: 'Lab: Iterators', 
        description: 'Master the essential python iterators for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#iterators', '#python', '#data']
      },
      {
        id: 'python Context Managers', 
        title: 'Lab: Context Managers', 
        description: 'Master the essential python context managers for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#context managers', '#python', '#data']
      },
      {
        id: 'python Asyncio', 
        title: 'Lab: Asyncio', 
        description: 'Master the essential python asyncio for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#asyncio', '#python', '#data']
      },
      {
        id: 'python Generators', 
        title: 'Lab: Generators', 
        description: 'Master the essential python generators for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#generators', '#python', '#data']
      },
      {
        id:'list comprehensions',
        title: 'Lab: List Comprehensions',
        description: 'Master the essential python list comprehensions for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#list comprehensions', '#python', '#data']
      },
      {
        id:'dictionary comprehensions',
        title: 'Lab: Dictionary Comprehensions',
        description: 'Master the essential python dictionary comprehensions for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#dictionary comprehensions', '#python', '#data']
      },
      {
        id:'set comprehensions',
        title: 'Lab: Set Comprehensions',
        description: 'Master the essential python set comprehensions for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#set comprehensions', '#python', '#data']
      },
      {
        id:'generator comprehensions',
        title: 'Lab: Generator Comprehensions',
        description: 'Master the essential python generator comprehensions for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#generator comprehensions', '#python', '#data']
      },
      {id:'python-error-handling',
        title: 'Lab: Error Handling',
        description: 'Master the essential python error handling for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#error handling', '#python', '#data']
      },
      {
        id:'enumerate',
        title: 'Lab: Enumerate',
        description: 'Master the essential python enumerate for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#enumerate', '#python', '#data']
      },
      {
        id:'zip',
        title: 'Lab: Zip',
        description: 'Master the essential python zip for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#zip', '#python', '#data']
      },
      {
        id:'map',
        title: 'Lab: Map',
        description: 'Master the essential python map for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#map', '#python', '#data']
      },
      {
        id:'filter',
        title: 'Lab: Filter',
        description: 'Master the essential python filter for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#filter', '#python', '#data']
      },
      {
        id: 'lambda functions',
        title: 'Lab: Lambda Functions',
        description: 'Master the essential lambda functions for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#lambda', '#python', '#data']
      },
      {
        id: 'python File Handling',
        title: 'Lab: File Handling 1',
        description: 'Master the essential python file handling for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#file handling', '#python', '#data']
      },
      {
        id: 'python File Handling',
        title: 'Lab: File Handling 2',
        description: 'Master the essential python file handling for navigation and file management',
        level: 'Advanced',
        duration: '30 mins',
        tags: ['#file handling', '#python', '#data']
      },
  ];

  const getLevelColor = (level: Lab['level']): string => {
    switch(level) {
      case 'Beginner':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      case 'Intermediate':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
      case 'Advanced':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300';
    }
  };

  const handleStartLab = (labId: string) => {
    navigate(`/labs/python/${labId}`);
  };

  return (
    <main
      className={`transition-all duration-300 flex-1 overflow-y-auto bg-gray-50 dark:bg-stone-900 
        ${isExpanded ? 'md:ml-64' : 'ml-0'}
      `}
    >
      <div className="min-h-screen pt-18 p-10">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/labs')}
          className="inline-flex items-center gap-2 text-gray-600 dark:text-stone-400 hover:text-green-600 dark:hover:text-green-400 mb-8 font-cli"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Labs
        </button>

        {/* Header Section */}
        <div className="mb-12 bg-white dark:bg-stone-900 rounded-2xl p-8 border border-gray-100 dark:border-stone-900">
          <div className="flex items-start gap-6">
            {/* Linux Logo */}
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-white dark:bg-stone-700 p-3 rounded-xl shadow-md border border-gray-200 dark:border-stone-600 flex items-center justify-center">
                <img 
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" 
                  alt="Python"
                  className="w-16 h-16 object-contain"
                />
              </div>
            </div>

            {/* Header Content */}
            <div className="flex-grow">
              <h1 className="text-4xl font-cli text-gray-900 dark:text-white mb-2 font-cli">
                Python Programming Labs
              </h1>
              <p className="text-gray-600 dark:text-stone-400 text-base leading-relaxed font-cli mb-4">
                Essential skills for Python developers. Learn Python basics, data structures, OOP, algorithms, and more.
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-6 pt-4 border-t border-gray-200 dark:border-stone-700">
                {/* Labs Count */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-stone-500 font-cli">Labs</p>
                    <p className="text-lg font-cli text-gray-900 dark:text-white font-cli">30 Labs</p>
                  </div>
                </div>

                {/* Time Duration */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-stone-500 font-cli">Duration</p>
                    <p className="text-lg font-cli text-gray-900 dark:text-white font-cli">10-15 Hours</p>
                  </div>
                </div>

                {/* Difficulty Level */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-stone-500 font-cli">Level</p>
                    <p className="text-lg font-cli text-gray-900 dark:text-white font-cli">Beginner to Advanced Levels</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Labs Cards Section */}
        <div>
          <h2 className="text-2xl font-cli text-gray-900 dark:text-white mb-6 font-cli">Available Labs</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pythonLabsData.map((lab) => (
              <div
                key={lab.id}
                className="group relative p-6 rounded-2xl overflow-hidden transition-all duration-300 border border-gray-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-green-300 dark:hover:border-green-700 hover:shadow-2xl hover:shadow-green-500/10 dark:hover:shadow-stone-900/50 hover:-translate-y-2 will-change-transform cursor-pointer flex flex-col h-full"
              >
                {/* Static Green Dots */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div 
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(16, 185, 129, 0.3) 0.6px, transparent 0.6px)`,
                      backgroundSize: '5px 5px',
                      transform: 'rotate(-12deg) scale(1.5)',
                      transformOrigin: 'center'
                    }}
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Top Section with Play Icon and Level Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <button 
                      onClick={() => handleStartLab(lab.id)}
                      className="p-2 rounded-lg bg-gray-100 dark:bg-stone-700 text-gray-600 dark:text-stone-400 group-hover:bg-green-100 dark:group-hover:bg-green-900/30 group-hover:text-green-600 dark:group-hover:text-green-400 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                    >
                      <Play className="w-5 h-5" />
                    </button>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${getLevelColor(lab.level)}`}>
                      {lab.level}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-cli text-gray-900 dark:text-white mb-2 font-cli">
                    {lab.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-stone-400 text-sm font-cli mb-4 flex-grow">
                    {lab.description}
                  </p>

                  {/* Tags/Hashtags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {lab.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-md font-cli hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-200 cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Duration and Action */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-stone-700">
                    <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-stone-400 font-cli">
                      <Clock className="w-4 h-4" />
                      <span>{lab.duration}</span>
                    </div>
                    <button 
                      onClick={() => handleStartLab(lab.id)}
                      className="opacity-0 group-hover:opacity-100 text-gray-600 dark:text-stone-300 group-hover:text-green-600 dark:group-hover:text-green-400 px-3 py-1.5 rounded-lg font-medium text-sm transition-all duration-300 flex items-center gap-2 font-cli w-fit hover:bg-green-50 dark:hover:bg-green-900/20"
                    >
                      <span>Start</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default PythonLabs;
