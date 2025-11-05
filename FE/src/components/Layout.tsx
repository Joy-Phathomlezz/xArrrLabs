import { SidebarProvider } from '../contexts/SidebarContext'
// import Dashboard from './Dashboard';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom'; 



const Layout = () => {

  return (
    <>
      <SidebarProvider>
          <div className="relative min-h-screen bg-white dark:bg-stone-900 text-gray-900 dark:text-white">
            <Navbar />
            <div className='flex'> 
            <Sidebar/>
            <Outlet/>
            </div>
          </div>
        </SidebarProvider>
      </>
    
  );
};

export default Layout;