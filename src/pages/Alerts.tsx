import React, { useState } from 'react';
import { useAlerts, Alert } from '../context/AlertContext';
import { Flame, Leaf, AlertTriangle, Cloud, Info, CheckCircle, Filter } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import { useTranslation } from 'react-i18next';

const Alerts: React.FC = () => {
  const { alerts, markAsRead, markAllAsRead, clearAlert } = useAlerts();
  const [filter, setFilter] = useState<Alert['type'] | 'all'>('all');
  const [severityFilter, setSeverityFilter] = useState<Alert['severity'] | 'all'>('all');
  const [showReadAlerts, setShowReadAlerts] = useState(true);
  const { t } = useTranslation();
  
  const filteredAlerts = alerts.filter((alert): alert is Alert => {
    if (!alert) return false;
    const typeMatch = filter === 'all' || alert.type === filter;
    const severityMatch = severityFilter === 'all' || alert.severity === severityFilter;
    const readStatusMatch = showReadAlerts || !alert.read;
    return typeMatch && severityMatch && readStatusMatch;
  });
  
  const getAlertIcon = (alert: Alert | null) => {
    if (!alert) {
      return <Info className="w-6 h-6 text-gray-500" />;
    }
    
    switch (alert.type) {
      case 'fire':
        return <Flame className="w-6 h-6 text-red-500" />;
      case 'animal':
        return <Leaf className="w-6 h-6 text-green-500" />;
      case 'theft':
        return <AlertTriangle className="w-6 h-6 text-orange-500" />;
      case 'weather':
        return <Cloud className="w-6 h-6 text-blue-500" />;
      default:
        return <Info className="w-6 h-6 text-gray-500" />;
    }
  };
  
  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300';
      case 'high':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300';
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300';
      case 'low':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    }
  };
  
  const typeLabels = {
    all: t('All Types'),
    fire: t('Fire Alerts'),
    animal: t('Animal Intrusion'),
    theft: t('Wood Theft'),
    weather: t('Weather Alerts'),
    system: t('System Alerts'),
  };
  
  const severityLabels = {
    all: t('All Severity'),
    critical: t('Critical'),
    high: t('High'),
    medium: t('Medium'),
    low: t('Low'),
  };

  return (
    <>
      <Navbar />
      <div className="space-y-6 mt-8">
        <div className="bg-white dark:bg-[#232f3e] rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between">
            <h1 className="text-2xl font-bold mb-4 md:mb-0">{t('Alert Center')}</h1>
            
            <div className="flex items-center space-x-2">
              <button 
                onClick={markAllAsRead}
                className="flex items-center px-3 py-2 border border-green-500 text-green-600 dark:text-white dark:border-green-400 rounded-md hover:bg-green-50 dark:hover:bg-green-700/30 transition-colors bg-white dark:bg-green-900/30"
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                <span>{t('Mark all as read')}</span>
              </button>
            </div>
          </div>
          
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#232f3e] rounded-b-xl shadow-inner dark:shadow-[inset_0_2px_12px_0_rgba(0,0,0,0.25)]">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center">
                <Filter className="w-4 h-4 mr-1 text-gray-500 dark:text-gray-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('Filters:')}</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as any)}
                  className="rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm py-1"
                >
                  {Object.entries(typeLabels).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
                
                <select 
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value as any)}
                  className="rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm py-1"
                >
                  {Object.entries(severityLabels).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={showReadAlerts}
                    onChange={() => setShowReadAlerts(!showReadAlerts)}
                    className="rounded border-gray-300 dark:border-gray-600 text-green-600 focus:ring-green-500"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{t('Show read alerts')}</span>
                </label>
              </div>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredAlerts.length > 0 ? (
              filteredAlerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className={`p-6 flex ${!alert.read ? 'bg-green-50 dark:bg-gray-700/50' : ''}`}
                >
                  <div className="mr-4">
                    {getAlertIcon(alert)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-medium">{t(alert.title)}</h3>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">{t(alert.description)}</p>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{alert.time}</span>
                    </div>
                    
                    <div className="mt-4 flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <span className="mr-4">{t('Location:')} {alert.location}</span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>{t(alert.severity)}</span>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-end space-x-4 text-sm">
                      {!alert.read && (
                        <button 
                          onClick={() => markAsRead(alert.id)}
                          className="text-green-600 dark:text-green-400 hover:underline"
                        >
                          {t('Mark as read')}
                        </button>
                      )}
                      <button 
                        onClick={() => clearAlert(alert.id)}
                        className="text-red-600 dark:text-red-400 hover:underline"
                      >
                        {t('Delete')}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                {t('No alerts match your filters')}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Alerts;