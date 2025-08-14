import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map, 
  AlertTriangle, 
  BarChart3, 
  Settings,
  TreePine,
  LogOut,
  Info,
  Search
} from 'lucide-react';


const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [search, setSearch] = useState('');

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/nodes', label: 'Sensor Nodes', icon: <Map size={20} /> },
    { path: '/alerts', label: 'Alerts', icon: <AlertTriangle size={20} /> },
    { path: '/history', label: 'History', icon: <BarChart3 size={20} /> },
    { path: '/about', label: 'About', icon: <Info size={20} /> },
    { path: '/settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && search.trim()) {
      const match = navItems.find(item =>
        item.label.toLowerCase().includes(search.trim().toLowerCase())
      );
      if (match) {
        navigate(match.path);
        setSearch('');
      }
    }
  };

  return (
    <aside 
      className={`bg-gradient-to-b from-ocean-600 to-ocean-800 text-white transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      } hidden md:block`}
    >
      <div className="flex flex-col h-full">
        {/* Top section: Search, notifications, theme, avatar */}
        <div className="flex flex-col gap-4 p-4 border-b border-ocean-500/30">
          <div className="flex items-center">
            <TreePine size={28} className="text-ocean-100" />
            {!isCollapsed && (
              <h1 className="ml-3 text-xl font-bold text-white">GAIA</h1>
            )}
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="ml-auto text-ocean-200 hover:text-white"
            >
              {isCollapsed ? '→' : '←'}
            </button>
          </div>
          {/* Search bar */}
          {!isCollapsed && (
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Search size={18} className="text-gray-400" />
              </span>
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          )}
        </div>
        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-4 py-3 ${
                    location.pathname === item.path
                      ? 'bg-ocean-500/30 text-white'
                      : 'text-ocean-100 hover:bg-ocean-500/20 hover:text-white'
                  } transition duration-150 ${
                    isCollapsed ? 'justify-center' : ''
                  }`}
                >
                  <span>{item.icon}</span>
                  {!isCollapsed && <span className="ml-4">{item.label}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t border-ocean-500/30">
          <button className={`flex items-center text-ocean-100 hover:text-white ${
            isCollapsed ? 'justify-center w-full' : ''
          }`}>
            <LogOut size={20} />
            {!isCollapsed && <span className="ml-4">Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;