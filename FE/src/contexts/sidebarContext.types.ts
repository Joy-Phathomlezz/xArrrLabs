import { createContext } from 'react';

// Define the shape of our context
export interface SidebarContextType {
  isExpanded: boolean;
  toggleSidebar: () => void;
}

// Create the context with a meaningful default value
export const SidebarContext = createContext<SidebarContextType>({
  isExpanded: true,
  toggleSidebar: () => {
    console.warn('SidebarContext: toggleSidebar was called before Provider was set up');
  }
});