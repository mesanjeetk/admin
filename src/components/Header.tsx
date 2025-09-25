import React from 'react';
import { Menu, Bell, User, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  openSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ openSidebar }) => {
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b-3 border-black shadow-retro-sm sticky top-0 z-10">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center">
          <button
            type="button"
            className="text-gray-800 hover:text-primary-600 md:hidden"
            onClick={openSidebar}
          >
            <Menu size={24} />
          </button>
          <div className="relative flex-1 max-w-xs ml-4 md:ml-8">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-neutral-500" />
            </div>
            <input
              className="block w-full pl-10 pr-3 py-2 border-3 border-black rounded-md bg-white shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm"
              placeholder="Search..."
              type="search"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-1 text-neutral-800 hover:bg-primary-100 hover:text-primary-600 rounded-lg transition-all">
            <Bell size={24} />
            <span className="absolute top-1.5 right-14 bg-accent-500 w-2 h-2 rounded-full"></span>
          </button>
          
          <div className="border-3 border-black rounded-md shadow-retro-sm overflow-hidden">
            <button 
              className="flex items-center space-x-2 px-3 py-2 bg-primary-100 hover:bg-primary-200 transition-all"
              onClick={() => navigate('/settings')}
            >
              <User size={20} className="text-primary-800" />
              <span className="font-medium text-primary-800 hidden sm:block">Admin</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;