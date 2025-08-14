import React from 'react';
import { AlertTriangle, Info, Flame, Leaf, Cloud } from 'lucide-react';
import { useAlerts, Alert } from '../../context/AlertContext';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const AlertsCard: React.FC = () => {
  const { alerts, markAsRead } = useAlerts();
  const { t } = useTranslation();
  const recentAlerts = alerts.filter((alert): alert is Alert => alert !== null).slice(0, 5);

  const getAlertIcon = (alert: Alert | null) => {
    if (!alert) {
      return <Info className="w-5 h-5 text-gray-500" />;
    }
    
    switch (alert.type) {
      case 'fire':
        return <Flame className="w-5 h-5 text-red-500" />;
      case 'animal':
        return <Leaf className="w-5 h-5 text-green-500" />;
      case 'theft':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'weather':
        return <Cloud className="w-5 h-5 text-blue-500" />;
      default:
        return <Info className="w-5 h-5 text-gray-500" />;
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

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-medium">{t('Recent Alerts')}</h3>
      </div>
      
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {recentAlerts.length > 0 ? (
          recentAlerts.map((alert) => (
            <div 
              key={alert.id} 
              onClick={() => markAsRead(alert.id)}
              className={`p-4 flex items-start cursor-pointer transition duration-150
                ${!alert.read ? 'bg-ocean-100 dark:bg-ocean-900/40' : 'bg-white dark:bg-gray-800'}
                hover:bg-ocean-200 dark:hover:bg-ocean-900/60
                active:scale-95 active:shadow-inner
                focus:outline-none focus:ring-2 focus:ring-ocean-400
              `}
              tabIndex={0}
              role="button"
              aria-pressed={!alert.read}
            >
              <div className="mr-3 mt-0.5">
                {getAlertIcon(alert)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium truncate text-ocean-600 dark:text-white">{t(alert.title)}</p>
                  <span className="text-xs text-ocean-600 dark:text-white ml-2 whitespace-nowrap">{alert.time}</span>
                </div>
                <p className="text-sm text-ocean-600 dark:text-white mt-1">{alert.location}</p>
                <div className="mt-1">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                    {t(alert.severity)}
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-4 text-center text-ocean-600 dark:text-white">
            {t('No recent alerts')}
          </div>
        )}
      </div>
      
      <div className="px-5 py-3 bg-white dark:bg-[#1e293b] border-t border-gray-200 dark:border-gray-700">
        <Link
          to="/alerts"
          className="text-sm font-medium px-4 py-2 rounded-md bg-ocean-600 text-white hover:bg-ocean-700 hover:ring-2 hover:ring-ocean-300 dark:hover:ring-ocean-800 transition-colors block text-center mt-2 shadow transform hover:scale-105"
        >
          {t('View all alerts')}
        </Link>
      </div>
    </div>
  );
};

export default AlertsCard;