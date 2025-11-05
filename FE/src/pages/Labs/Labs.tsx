import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSidebar } from '../../contexts/useSidebar';

function Labs() {
  const { isExpanded } = useSidebar();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('labs');

  const labsData = [
    {
      id: 'python',
      title: 'Python Programming',
      description: 'Build powerful applications from scratch to production',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      highlights: ['#Python', '#OOP', '#DataStructures', '#Algorithms', '#APIs'],
      labsCount: 25,
    },
    {
      id: 'linux',
      title: 'Linux Administration',
      description: 'Command the terminal like a pro system architect',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
      highlights: ['#Shell', '#Networking', '#Security', '#SystemAdmin', '#Automation'],
      labsCount: 20,
    },
    {
      id: 'docker',
      title: 'Docker',
      description: 'Ship apps anywhere with container magic',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      highlights: ['#Containers', '#Images', '#Compose', '#Volumes', '#Networks'],
      labsCount: 12,
    },
    {
      id: 'kubernetes',
      title: 'Kubernetes',
      description: 'Orchestrate containers at scale like tech giants',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
      highlights: ['#Pods', '#Services', '#Deployments', '#ConfigMaps', '#Helm'],
      labsCount: 18,
    },
    {
      id: 'git',
      title: 'Git and Version Control',
      description: 'Never lose code again, collaborate like a team',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      highlights: ['#Git', '#GitHub', '#Branching', '#Merging', '#CI/CD'],
      labsCount: 15,
    },
    {
      id: 'jenkins',
      title: 'Jenkins',
      description: 'Automate everything and deploy with confidence',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg',
      highlights: ['#Pipeline', '#Automation', '#CI/CD', '#Plugins', '#Groovy'],
      labsCount: 10,
    },
  ];

  const playgroundsData = [
    {
      id: 'cloud',
      title: 'Cloud Playground',
      description: 'Break things safely in the cloud sandbox',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
      highlights: ['#AWS', '#Azure', '#GCP', '#Serverless', '#IaC'],
      labsCount: 1,
    },
    {
      id: 'k8s-playground',
      title: 'K8s Playground',
      description: 'Battle-test your cluster skills in real scenarios',
      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
      highlights: ['#Clusters', '#Workloads', '#Monitoring', '#Scaling', '#Troubleshooting'],
      labsCount: 1,
    },
  ];

  const currentData = activeTab === 'labs' ? labsData : playgroundsData;

  const handleCardClick = (id: string) => {
    navigate(`/labs/${id}`);
  };

  return (
    <main
      className={`transition-all duration-300 flex-1 overflow-y-auto bg-gray-50 dark:bg-stone-900 text-gray-900 dark:text-stone-100 
        ${isExpanded ? 'md:ml-64' : 'ml-0'}
      `}
    >
      <div className="min-h-screen pt-18 p-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-cli text-gray-900 dark:text-white mb-3 font-cli">Learn & Practice</h1>
          <p className="text-gray-600 dark:text-stone-400 text-lg font-cli">Choose your learning path and start building</p>
        </div>

        {/* Dual Switch Button */}
        <div className="flex justify-center mb-16">
          <div className="bg-gray-200 dark:bg-stone-800 p-1.5 rounded-xl inline-flex shadow-2xl border border-gray-300 dark:border-stone-900">
            <button
              onClick={() => setActiveTab('labs')}
              className={`px-8 py-3 rounded-lg font-cli text-base transition-all duration-500 ease-in-out ${
                activeTab === 'labs'
                  ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg shadow-green-600/30 scale-[1.02]'
                  : 'text-gray-600 dark:text-stone-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-300 dark:hover:bg-stone-700/50'
              }`}
            >
              Labs
            </button>
            <button
              onClick={() => setActiveTab('playgrounds')}
              className={`px-8 py-3 rounded-lg font-cli text-base transition-all duration-500 ease-in-out ${
                activeTab === 'playgrounds'
                  ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg shadow-green-600/30 scale-[1.02]'
                  : 'text-gray-600 dark:text-stone-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-300 dark:hover:bg-stone-700/50'
              }`}
            >
              Playgrounds
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {currentData.map((item, index) => {
            const level = ['Beginner', 'Intermediate', 'Advanced'][index % 3];

            return (
              <div
                key={item.id}
                className="group relative p-4 rounded-2xl overflow-hidden transition-all duration-300 border border-gray-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-green-300 dark:hover:border-green-700 hover:shadow-2xl hover:shadow-green-500/10 dark:hover:shadow-stone-900/50 hover:-translate-y-2 will-change-transform cursor-pointer flex flex-col h-full"
                onClick={() => handleCardClick(item.id)}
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

                {/* Header */}
                <div className="relative flex items-start justify-between mb-3 z-10">
                  <div className="bg-white dark:bg-stone-700 p-3 rounded-xl shadow-md border border-gray-200 dark:border-stone-600">
                    <img 
                      src={item.iconUrl} 
                      alt={item.title}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <span className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-stone-700/80 text-gray-600 dark:text-stone-300 rounded-md border border-gray-200 dark:border-stone-600/50 font-cli">
                    {level}
                  </span>
                </div>

                {/* Title + Description + Labs Count */}
                <div className="relative flex-grow mb-3 z-10 min-h-0">
                  <div className="flex items-baseline justify-between mb-1.5">
                    <h3 className="text-lg font-cli text-gray-900 dark:text-white tracking-tight font-cli">
                      {item.title}
                    </h3>
                    <span className="text-xs text-gray-400 dark:text-stone-500 font-cli ml-2 flex-shrink-0">
                      {item.labsCount} {item.labsCount === 1 ? 'Lab' : 'Labs'}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-stone-400 text-[15px] leading-relaxed line-clamp-2 font-cli">
                    {item.description}
                  </p>
                </div>

                {/* Tags + Explore Button */}
                <div className="relative flex items-center justify-between z-10 mt-auto gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.highlights.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-xs font-medium bg-green-50 dark:bg-stone-700/80 text-green-700 dark:text-green-400 rounded-md border border-green-200 dark:border-stone-600/50 font-cli pointer-events-none"
                      >
                        {tag}
                      </span>
                    ))}
                    {item.highlights.length > 2 && (
                      <span className="px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-stone-700/80 text-gray-500 dark:text-stone-400 rounded-md border border-gray-200 dark:border-stone-600/50 font-cli pointer-events-none">
                        +{item.highlights.length - 2}
                      </span>
                    )}
                  </div>

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardClick(item.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-gray-600 dark:text-stone-300 group-hover:text-green-600 dark:group-hover:text-green-400 px-4 py-1.5 rounded-lg font-medium text-sm transition-all duration-300 flex items-center gap-2 font-cli relative overflow-hidden whitespace-nowrap flex-shrink-0"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative">Explore</span>
                    <svg className="w-3.5 h-3.5 relative" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* More Labs Coming Soon */}
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-stone-900 dark:to-stone-900 rounded-2xl p-12 text-center border border-gray-300 dark:border-stone-900 shadow-2xl">
          <h2 className="text-4xl font-cli text-gray-900 dark:text-white mb-4 font-cli">More Labs Coming Soon</h2>
          <p className="text-gray-700 dark:text-stone-300 text-lg mb-8 max-w-2xl mx-auto font-cli">
            We're constantly building new labs and playgrounds to help you level up your skills. 
            Stay tuned for exciting additions in DevOps, Cloud Native, and more!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-cli rounded-xl hover:shadow-lg hover:shadow-green-600/40 transition-all duration-300 hover:scale-105">
              Request More Labs
            </button>
            <button className="px-8 py-4 bg-gray-300 dark:bg-stone-600 text-gray-900 dark:text-white font-cli rounded-xl hover:bg-gray-400 dark:hover:bg-stone-500 transition-all duration-300 hover:scale-105 border border-gray-400 dark:border-stone-500">
              Get Notified
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Labs;
