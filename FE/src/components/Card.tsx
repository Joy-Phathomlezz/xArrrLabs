import React from "react";

interface CardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  difficulty?: string;
  labsCount?: number;
  tags?: string[];
  color?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  icon: Icon,
  title,
  description,
  difficulty = "Beginner",
  labsCount = 1,
  tags = [],
  color = "from-cyan-500 to-blue-500",
  onClick,
}) => {
  const visibleTags = tags.slice(0, 2);
  const remainingCount = tags.length - 2;

  return (
    <div
      onClick={onClick}
      className="group relative p-4 rounded-2xl overflow-hidden transition-all duration-300 border border-gray-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-green-300 dark:hover:border-green-700 hover:shadow-2xl hover:shadow-green-500/10 dark:hover:shadow-stone-900/50 hover:-translate-y-2 will-change-transform cursor-pointer flex flex-col h-full"
    >
      {/* Static Green Dots - More Transparent */}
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
        <div className={`bg-gradient-to-br ${color} p-3 rounded-xl shadow-md`}>
          <Icon className="w-6 h-6 text-white" strokeWidth={2} />
        </div>
        <span className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-stone-700/80 text-gray-600 dark:text-stone-300 rounded-md border border-gray-200 dark:border-stone-600/50 font-cli">
          {difficulty}
        </span>
      </div>

      {/* Title + Description + Labs Count */}
      <div className="relative flex-grow mb-3 z-10 min-h-0">
        <div className="flex items-baseline justify-between mb-1.5">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight font-cli">
            {title}
          </h3>
          <span className="text-xs text-gray-400 dark:text-stone-500 font-cli ml-2 flex-shrink-0">
            {labsCount} {labsCount === 1 ? 'Lab' : 'Labs'}
          </span>
        </div>
        <p className="text-gray-600 dark:text-stone-400 text-[15px] leading-relaxed line-clamp-2 font-cli">
          {description}
        </p>
      </div>

      {/* Tags + Explore Button in Same Row */}
      <div className="relative flex items-center justify-between z-10 mt-auto gap-2">
        {/* Tags on Left */}
        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 text-xs font-medium bg-green-50 dark:bg-stone-700/80 text-green-700 dark:text-green-400 rounded-md border border-green-200 dark:border-stone-600/50 font-cli pointer-events-none"
            >
              {tag}
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-stone-700/80 text-gray-500 dark:text-stone-400 rounded-md border border-gray-200 dark:border-stone-600/50 font-cli pointer-events-none">
              +{remainingCount}
            </span>
          )}
        </div>

        {/* Explore Button on Right */}
        <button className="opacity-0 group-hover:opacity-100 text-gray-600 dark:text-stone-300 group-hover:text-green-600 dark:group-hover:text-green-400 px-4 py-1.5 rounded-lg font-medium text-sm transition-all duration-300 flex items-center gap-2 font-cli relative overflow-hidden whitespace-nowrap flex-shrink-0">
          {/* Glow effect */}
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          <span className="relative">Explore</span>
          <svg className="w-3.5 h-3.5 relative" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Card;
