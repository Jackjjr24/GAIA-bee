import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bell, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAlerts } from '../../context/AlertContext';

const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const { isDarkMode, toggleTheme } = useTheme();
  const { alerts } = useAlerts();
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const unreadAlerts = alerts.filter(alert => !alert.read).length;

  return (
    <nav className="w-full bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-2xl font-extrabold text-ocean-600 tracking-tight">GAIA</span>
          <span className="hidden sm:inline text-gray-400 font-light text-lg">{t('Forest Monitoring')}</span>
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-gray-700 dark:text-gray-200 hover:text-ocean-600 transition font-medium">{t('Dashboard')}</Link>
          <Link to="/nodes" className="text-gray-700 dark:text-gray-200 hover:text-ocean-600 transition font-medium">{t('Nodes')}</Link>
          <Link to="/alerts" className="text-gray-700 dark:text-gray-200 hover:text-ocean-600 transition font-medium">{t('Alerts')}</Link>
          <Link to="/history" className="text-gray-700 dark:text-gray-200 hover:text-ocean-600 transition font-medium">{t('History')}</Link>
          {/* Notification, theme, avatar */}
          <div className="flex items-center gap-8 ml-6">
            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setIsAlertsOpen(!isAlertsOpen)}
                className="p-1 rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-200 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <Bell size={22} />
                {unreadAlerts > 0 && (
                  <span className="absolute top-0 right-0 inline-block w-4 h-4 text-xs text-white bg-red-500 rounded-full">
                    {unreadAlerts}
                  </span>
                )}
              </button>
              {isAlertsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-900 rounded-xl shadow-2xl py-2 z-50 border-2 border-gray-400 dark:border-gray-700">
                  <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-sm font-medium">Notifications</h3>
                  </div>
                  {alerts.slice(0, 5).map((alert) => (
                    <div 
                      key={alert.id} 
                      className={`px-4 py-3 transition-colors duration-150 hover:bg-gray-100 dark:hover:bg-gray-800`}
                    >
                      <p className="text-sm font-medium select-none cursor-default">{alert.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{alert.time}</p>
                    </div>
                  ))}
                  <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
                    <Link to="/alerts" className="text-sm text-green-600 dark:text-green-400 hover:underline">View all notifications</Link>
                  </div>
                </div>
              )}
            </div>
            {/* Theme toggle */}
            <button 
              onClick={toggleTheme}
              className="p-1 rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-200 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {isDarkMode ? <Sun size={22} /> : <Moon size={22} />}
            </button>
            {/* User avatar */}
            <div className="flex items-center">
              <img 
                src="logo/ChatGPT Image May 3, 2025, 06_23_04 PM.png" 
                alt="User profile" 
                className="h-8 w-8 rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 