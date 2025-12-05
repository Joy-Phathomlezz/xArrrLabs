import { useSidebar } from '../contexts/useSidebar'

const cards = [
  {
    id: 1,
    title: 'Custom-Built Virtual Labs',
    description:
      'Create tailor-made, semi-free lab environments that mirror real-world stacks, so learners can practice without touching production or wrestling with complex local setup.',
  },
  {
    id: 2,
    title: 'Smart Answer Verification',
    description:
      'Attach step-aware checks, expected outputs, and edge-case validators to every lab so both learners and givers get clear, automated verification of what really works.',
  },
  {
    id: 3,
    title: 'Cohort-Centric Journeys',
    description:
      'Group learners into focused cohorts with shared labs, timelines, and goals, turning every batch into a collaborative journey instead of a lonely solo grind.',
  },
  {
    id: 4,
    title: 'Shared Projects and Notes Hub',
    description:
      'Store projects, walkthroughs, cheatsheets, and deep-dive notes in one basket, making it easy for the community to discover, fork, and evolve resources together.',
  },
  {
    id: 5,
    title: 'Live Community Chat Rooms',
    description:
      'Host always-on chat spaces where learners, mentors, and creators can debug in real time, swap ideas, and stay connected around labs, cohorts, and upcoming drops.',
  },
  {
    id: 6,
    title: 'Assignments, Dues, and Insights',
    description:
      'Track lab dues, assignment deadlines, and project milestones from a single view, with progress signals that highlight who is flying, who is stuck, and where support is needed most.',
  },
]

function Dashboard() {
  const { isExpanded } = useSidebar()

  return (
    <>
      <main
        className={`fixed top-14 right-0 bottom-0 transition-all duration-300
      ${isExpanded ? 'left-64' : 'left-0'}`}
      >
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-cli text-gray-900 dark:text-white mb-4">
              Welcome to Studio
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Build, share, and run collaborative virtual labs with cohorts, community chat, and all your assignments, projects, and notes in one place.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="bg-white dark:bg-stone-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700"
                >
                  <h3 className="text-lg font-cli text-gray-900 dark:text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {card.description}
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
