import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  X, 
  LayoutDashboard, 
  ShoppingCart, 
  PackageCheck, 
  Users, 
  BarChart3, 
  PackageOpen,
  Settings,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  closeSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, closeSidebar }) => {
  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Products', icon: <PackageCheck size={20} />, path: '/products' },
    { name: 'Orders', icon: <ShoppingCart size={20} />, path: '/orders' },
    { name: 'Customers', icon: <Users size={20} />, path: '/customers' },
    { name: 'Analytics', icon: <BarChart3 size={20} />, path: '/analytics' },
    { name: 'Inventory', icon: <PackageOpen size={20} />, path: '/inventory' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
  ];

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 transition-opacity duration-200 md:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeSidebar}
      ></div>
      
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white transform transition-transform duration-200 ease-in-out border-r-3 border-black shadow-retro md:shadow-none md:translate-x-0 md:static md:h-screen ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 py-5 border-b-3 border-black">
            <h1 className="text-xl font-pixel text-primary-800">RetroMart</h1>
            <button
              onClick={closeSidebar}
              className="md:hidden text-gray-600 hover:text-gray-900"
            >
              <X size={24} />
            </button>
          </div>
          
          <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2.5 text-sm font-medium border-2 ${
                    isActive
                      ? 'bg-primary-500 text-white border-black shadow-retro-sm'
                      : 'text-gray-700 hover:bg-primary-100 border-transparent'
                  } rounded-md transition-all duration-150`
                }
                end={item.path === '/'}
              >
                <span className="mr-3">{item.icon}</span>
                <span className="font-retro text-base">{item.name}</span>
              </NavLink>
            ))}
          </nav>
          
          <div className="p-4 border-t-3 border-black">
            <button className="flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md w-full border-2 border-transparent hover:border-red-200 transition-all duration-150">
              <LogOut size={20} className="mr-3" />
              <span className="font-retro text-base">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;