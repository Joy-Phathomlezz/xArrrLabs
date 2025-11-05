import { useTheme } from '../contexts/useTheme';
import { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Laptop, ChevronDown } from 'lucide-react';
export function ThemeToggle() {
 const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const themes = [
    { value: 'light', label: 'Light', icon: <Sun className="h-4 w-4" /> },
    { value: 'dark', label: 'Dark', icon: <Moon className="h-4 w-4" /> },
    { value: 'system', label: 'System', icon: <Laptop className="h-4 w-4" /> },
  ];

  const activeTheme = themes.find(t => t.value === theme) ?? themes[2];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (

    <div ref={dropdownRef} className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 px-3 py-2 text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-stone-100 dark:hover:bg-stone-700 transition"
      >
        {activeTheme.icon}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-36 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 shadow-lg z-50">
          {themes.map(({ value, label, icon }) => (
            <button
              key={value}
              onClick={() => {
                setTheme(value as typeof theme);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 px-3 py-2 text-sm text-left transition ${
                theme === value
                  ? 'bg-stone-100 dark:bg-stone-700 font-semibold'
                  : 'hover:bg-stone-50 dark:hover:bg-stone-700'
              }`}
            >
              {icon}
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>

    

  );
}
