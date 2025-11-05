// import { useState, useRef, useEffect,  } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { ArrowLeft, Plus, MoreVertical, Maximize2, Minimize2, Clock, ChevronRight } from 'lucide-react';
// import { useSidebar } from '../../../contexts/useSidebar';

// interface Question {
//   id: number;
//   title: string;
//   task: string;
//   hint: string;
//   solution: string;
// }

// interface Terminal {
//   id: string;
//   name: string;
// }

// interface LabData {
//   id: string;
//   title: string;
//   description: string;
//   duration: number; // in minutes
//   questions: Question[];
// }

// const IptablesLab = () => {
//   const { isExpanded } = useSidebar();
//   const navigate = useNavigate();
//   const { labId } = useParams();

//   // State Management
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [terminals, setTerminals] = useState<Terminal[]>([
//     { id: '1', name: 'Terminal 1' }
//   ]);
//   const [activeTerminalId, setActiveTerminalId] = useState('1');
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const [showSolution, setShowSolution] = useState(false);
//   const [showHint, setShowHint] = useState(false);
//   const [separatorPosition, setSeparatorPosition] = useState(50);
//   const [isDragging, setIsDragging] = useState(false);
//   const [timeRemaining, setTimeRemaining] = useState(90); // 90 minutes
//   const separatorRef = useRef<HTMLDivElement>(null);
//   const containerRef = useRef<HTMLDivElement>(null);

//   // Mock lab data - replace with API call
//   const labData: LabData = {
//     id: 'linux-iptables',
//     title: 'Linux Iptables',
//     description: 'Learn to configure firewall rules using IPTables in Linux',
//     duration: 90,
//     questions: [
//       {
//         id: 1,
//         title: 'List Current Firewall Rules',
//         task: 'Display all current iptables rules for the INPUT chain in a readable format.',
//         hint: 'Use iptables with -L flag for list and -v for verbose output. Add -n to avoid DNS lookups.',
//         solution: 'sudo iptables -L INPUT -v -n'
//       },
//       {
//         id: 2,
//         title: 'Block SSH Access',
//         task: 'Create a rule to block incoming SSH connections (port 22) from a specific IP: 192.168.1.100',
//         hint: 'Use -A to append a rule, -i for input interface, -p for protocol, --dport for destination port, -j REJECT to reject the connection.',
//         solution: 'sudo iptables -A INPUT -i eth0 -p tcp -s 192.168.1.100 --dport 22 -j REJECT'
//       },
//       {
//         id: 3,
//         title: 'Allow HTTP Traffic',
//         task: 'Create a rule to allow incoming HTTP traffic (port 80) from anywhere.',
//         hint: 'Use -A INPUT, -p tcp, --dport 80, and -j ACCEPT',
//         solution: 'sudo iptables -A INPUT -p tcp --dport 80 -j ACCEPT'
//       }
//     ]
//   };

//   // Timer Effect
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeRemaining(prev => {
//         if (prev <= 0) {
//           clearInterval(timer);
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 60000); // Update every minute

//     return () => clearInterval(timer);
//   }, []);

//   // Draggable Separator
//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       if (!isDragging || !containerRef.current) return;

//       const container = containerRef.current.getBoundingClientRect();
//       const newPosition = ((e.clientX - container.left) / container.width) * 100;

//       if (newPosition > 20 && newPosition < 80) {
//         setSeparatorPosition(newPosition);
//       }
//     };

//     const handleMouseUp = () => {
//       setIsDragging(false);
//     };

//     if (isDragging) {
//       document.addEventListener('mousemove', handleMouseMove);
//       document.addEventListener('mouseup', handleMouseUp);
//     }

//     return () => {
//       document.removeEventListener('mousemove', handleMouseMove);
//       document.removeEventListener('mouseup', handleMouseUp);
//     };
//   }, [isDragging]);

//   const handleAddTerminal = () => {
//     const newId = String(terminals.length + 1);
//     setTerminals([...terminals, { id: newId, name: `Terminal ${newId}` }]);
//     setActiveTerminalId(newId);
//   };

//   const handleRemoveTerminal = (id: string) => {
//     if (terminals.length === 1) return;
//     const filtered = terminals.filter(t => t.id !== id);
//     setTerminals(filtered);
//     if (activeTerminalId === id) {
//       setActiveTerminalId(filtered[0].id);
//     }
//   };

//   const handleNextQuestion = () => {
//     if (currentQuestionIndex < labData.questions.length - 1) {
//       setCurrentQuestionIndex(currentQuestionIndex + 1);
//       setShowSolution(false);
//       setShowHint(false);
//     }
//   };

//   const currentQuestion = labData.questions[currentQuestionIndex];
//   const formatTime = (minutes: number) => {
//     const hours = Math.floor(minutes / 60);
//     const mins = minutes % 60;
//     return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
//   };

//   if (isFullscreen) {
//     return (
//       <div className="fixed inset-0 z-50 bg-gray-900 text-white flex flex-col">
//         {/* Fullscreen Terminal Header */}
//         <div className="h-12 bg-stone-800 border-b border-green-700 flex items-center justify-between px-4">
//           <span className="font-cli text-sm">{terminals.find(t => t.id === activeTerminalId)?.name}</span>
//           <button
//             onClick={() => setIsFullscreen(false)}
//             className="p-1 hover:bg-stone-700 rounded text-white"
//           >
//             <Minimize2 className="w-4 h-4" />
//           </button>
//         </div>

//         {/* Fullscreen Terminal */}
//         <div className="flex-1 bg-gray-900">
//           <div className="w-full h-full font-cli text-sm">
//             {/* Terminal content would go here - integrate xterm.js */}
//             <div className="p-4">
//               <p>Interactive terminal connected to AWS instance...</p>
//               <p className="text-green-400 mt-2">$ </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <main
//       className={`transition-all duration-300 flex-1 overflow-hidden bg-gray-50 dark:bg-stone-900
//         ${isExpanded ? 'md:ml-64' : 'ml-0'}
//       `}
//     >
//       <div className="h-screen flex flex-col pt-14">
//         {/* Header */}
//         <div className="h-16 bg-white dark:bg-stone-800 border-b border-gray-200 dark:border-stone-700 px-6 flex items-center justify-between">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => navigate('/labs/linux')}
//               className="p-1.5 hover:bg-gray-100 dark:hover:bg-stone-700 rounded-lg transition-colors"
//             >
//               <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-stone-400" />
//             </button>
//             <div>
//               <h1 className="text-lg font-cli text-gray-900 dark:text-white">{labData.title}</h1>
//               <p className="text-xs text-gray-500 dark:text-stone-400 font-cli">Question {currentQuestionIndex + 1} of {labData.questions.length}</p>
//             </div>
//           </div>

//           {/* Timer */}
//           <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-900/50">
//             <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
//             <span className="text-sm font-cli text-amber-900 dark:text-amber-200">
//               {formatTime(timeRemaining)} remaining
//             </span>
//           </div>
//         </div>

//         {/* Main Content Area */}
//         <div ref={containerRef} className="flex-1 flex overflow-hidden">
//           {/* Questions Container */}
//           <div style={{ width: `${separatorPosition}%` }} className="overflow-y-auto bg-white dark:bg-stone-900 border-r border-gray-200 dark:border-stone-700">
//             <div className="p-6">
//               {/* Question Title */}
//               <div className="mb-6">
//                 <h2 className="text-2xl font-cli text-gray-900 dark:text-white mb-2">
//                   {currentQuestion.title}
//                 </h2>
//                 <div className="h-1 w-12 bg-green-500 rounded"></div>
//               </div>

//               {/* Task Section */}
//               <div className="mb-6">
//                 <h3 className="text-sm font-cli text-gray-600 dark:text-stone-400 uppercase tracking-wide mb-3">Task</h3>
//                 <p className="text-base text-gray-700 dark:text-stone-300 font-cli leading-relaxed bg-gray-50 dark:bg-stone-800 p-4 rounded-lg border border-gray-200 dark:border-stone-700">
//                   {currentQuestion.task}
//                 </p>
//               </div>

//               {/* Hint Section */}
//               <div className="mb-6">
//                 <button
//                   onClick={() => setShowHint(!showHint)}
//                   className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg border border-blue-200 dark:border-blue-900/50 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors font-cli text-sm mb-3"
//                 >
//                   <span>💡 {showHint ? 'Hide' : 'Show'} Hint</span>
//                 </button>
//                 {showHint && (
//                   <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-lg p-4 text-blue-900 dark:text-blue-100 font-cli text-sm leading-relaxed">
//                     {currentQuestion.hint}
//                   </div>
//                 )}
//               </div>

//               {/* Solution Section */}
//               <div className="mb-8">
//                 <button
//                   onClick={() => setShowSolution(!showSolution)}
//                   className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg border border-green-200 dark:border-green-900/50 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors font-cli text-sm mb-3"
//                 >
//                   <span>✓ {showSolution ? 'Hide' : 'Show'} Solution</span>
//                 </button>
//                 {showSolution && (
//                   <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/50 rounded-lg p-4 font-mono text-sm text-green-900 dark:text-green-100 overflow-x-auto">
//                     <code>{currentQuestion.solution}</code>
//                   </div>
//                 )}
//               </div>

//               {/* Navigation */}
//               <div className="flex gap-3">
//                 <button
//                   onClick={handleNextQuestion}
//                   disabled={currentQuestionIndex >= labData.questions.length - 1}
//                   className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 dark:disabled:bg-stone-700 text-white rounded-lg font-cli text-sm transition-colors disabled:cursor-not-allowed"
//                 >
//                   <span>Next Question</span>
//                   <ChevronRight className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Draggable Separator */}
//           <div
//             ref={separatorRef}
//             onMouseDown={() => setIsDragging(true)}
//             className="w-1 bg-gray-300 dark:bg-stone-600 hover:bg-green-500 dark:hover:bg-green-500 cursor-col-resize transition-colors hover:w-1.5"
//           />

//           {/* Terminal Container */}
//           <div style={{ width: `${100 - separatorPosition}%` }} className="overflow-hidden flex flex-col bg-gray-900">
//             {/* Terminal Header */}
//             <div className="h-12 bg-stone-800 border-b border-green-700 flex items-center justify-between px-4">
//               <div className="flex items-center gap-2 flex-1 overflow-x-auto">
//                 {terminals.map((terminal) => (
//                   <button
//                     key={terminal.id}
//                     onClick={() => setActiveTerminalId(terminal.id)}
//                     className={`px-3 py-1 rounded text-xs font-cli whitespace-nowrap transition-colors ${
//                       activeTerminalId === terminal.id
//                         ? 'bg-green-600 text-white'
//                         : 'bg-stone-700 text-stone-300 hover:bg-stone-600'
//                     }`}
//                   >
//                     {terminal.name}
//                     {terminals.length > 1 && (
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           handleRemoveTerminal(terminal.id);
//                         }}
//                         className="ml-2 inline hover:text-red-400"
//                       >
//                         ×
//                       </button>
//                     )}
//                   </button>
//                 ))}

//                 <button
//                   onClick={handleAddTerminal}
//                   className="p-1 rounded hover:bg-stone-600 text-stone-400 hover:text-green-400 transition-colors ml-2"
//                   title="Add new terminal"
//                 >
//                   <Plus className="w-4 h-4" />
//                 </button>
//               </div>

//               <div className="flex items-center gap-2 ml-4">
//                 {/* Stop Lab Button */}
//                 <button
//                   onClick={() => window.open(`/labs/linux/ip-tables/results`, '_blank')}
//                   className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-cli transition-colors"
//                 >
//                   Stop Lab
//                 </button>

//                 {/* Fullscreen Toggle */}
//                 <button
//                   onClick={() => setIsFullscreen(true)}
//                   className="p-1 rounded hover:bg-stone-700 text-stone-400 hover:text-green-400 transition-colors"
//                   title="Fullscreen terminal"
//                 >
//                   <Maximize2 className="w-4 h-4" />
//                 </button>

//                 {/* Menu */}
//                 <div className="relative group">
//                   <button className="p-1 rounded hover:bg-stone-700 text-stone-400 hover:text-green-400 transition-colors">
//                     <MoreVertical className="w-4 h-4" />
//                   </button>
//                   <div className="absolute right-0 mt-1 bg-stone-700 border border-stone-600 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity z-10">
//                     <button className="block w-full text-left px-4 py-2 text-xs text-stone-200 hover:bg-stone-600 font-cli hover:text-green-400 whitespace-nowrap">
//                       Reset Lab
//                     </button>
//                     <button className="block w-full text-left px-4 py-2 text-xs text-stone-200 hover:bg-stone-600 font-cli hover:text-green-400 whitespace-nowrap border-t border-stone-600">
//                       View Port: 8080
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Terminal Output Area */}
//             <div className="flex-1 overflow-hidden bg-gray-900">
//               <div className="w-full h-full font-cli text-sm text-green-400 p-4 overflow-auto">
//                 {/* XTerm.js would be integrated here */}
//                 <div className="text-gray-500">
//                   <p>$ Connected to AWS EC2 Instance</p>
//                   <p>$ Lab ID: {labId}</p>
//                   <p>$ Type your commands below...</p>
//                   <p className="mt-4 text-green-400">$ </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default IptablesLab;

import React from 'react'

function IPtables_lab() {
  return (
    <div>IPtables_lab</div>
  )
}

export default IPtables_lab