import { useState } from 'react';
import type { ReactNode } from 'react';
import { SidebarContext } from './sidebarContext.types';

// Provider Props type
interface SidebarProviderProps {
  children: ReactNode;
}

// Provider Component
export function SidebarProvider({ children }: SidebarProviderProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleSidebar = () => {
    setIsExpanded(prev => !prev);
  };

  return (
    <SidebarContext.Provider value={{ isExpanded, toggleSidebar }}>
      {children}
    </SidebarContext.Provider>
  );
}

// Hook to use the sidebar context
