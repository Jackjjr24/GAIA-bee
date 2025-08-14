import React, { useState } from 'react';
import { Bell, Search, Moon, Sun, Menu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAlerts } from '../../context/AlertContext';

const Header: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { alerts } = useAlerts();
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const unreadAlerts = alerts.filter(alert => !alert.read).length;

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm z-20">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center md:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white"
          >
            <Menu size={24} />
          </button>
        </div>
        
        <div className="flex-1 mx-4">
          <div className="relative max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <Search size={18} className="text-gray-400" />
            </span>
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button 
              onClick={() => setIsAlertsOpen(!isAlertsOpen)}
              className="p-1 rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <Bell size={20} />
              {unreadAlerts > 0 && (
                <span className="absolute top-0 right-0 inline-block w-4 h-4 text-xs text-white bg-red-500 rounded-full">
                  {unreadAlerts}
                </span>
              )}
            </button>
            
            {isAlertsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 z-50 border border-gray-200 dark:border-gray-700">
                <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-sm font-medium">Notifications</h3>
                </div>
                {alerts.slice(0, 5).map((alert) => (
                  <div 
                    key={alert.id} 
                    className={`px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 ${!alert.read ? 'bg-green-50 dark:bg-gray-700' : ''}`}
                  >
                    <p className="text-sm font-medium">{alert.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{alert.time}</p>
                  </div>
                ))}
                <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
                  <a href="/alerts" className="text-sm text-green-600 dark:text-green-400 hover:underline">View all notifications</a>
                </div>
              </div>
            )}
          </div>
          
          <button 
            onClick={toggleTheme}
            className="p-1 rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <div className="flex items-center">
            <img 
              src="https://images.pexels.com/photos/6386956/pexels-photo-6386956.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="User profile" 
              className="h-8 w-8 rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;