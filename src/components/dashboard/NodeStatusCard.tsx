import React from 'react';
import { Battery, Signal, Clock, ThermometerSun, Droplets } from 'lucide-react';
import { SensorNode } from '../../data/mockData';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface NodeStatusCardProps {
  nodes: SensorNode[];
}

const NodeStatusCard: React.FC<NodeStatusCardProps> = ({ nodes }) => {
  const { t } = useTranslation();
  const totalNodes = nodes.length;
  const onlineNodes = nodes.filter(node => node.status === 'online').length;
  const warningNodes = nodes.filter(node => node.status === 'warning').length;
  const criticalNodes = nodes.filter(node => node.status === 'critical').length;
  const offlineNodes = nodes.filter(node => node.status === 'offline').length;
  
  const getBatteryIcon = (level: number) => {
    if (level > 75) return <Battery className="w-4 h-4 text-green-500" />;
    if (level > 30) return <Battery className="w-4 h-4 text-yellow-500" />;
    return <Battery className="w-4 h-4 text-red-500" />;
  };
  
  const getStatusColor = (status: SensorNode['status']) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-medium">{t('Node Status')}</h3>
      </div>
      
      <div className="p-4 grid grid-cols-4 gap-4 border-b border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-500">{onlineNodes}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{t('Online')}</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-500">{warningNodes}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{t('Warning')}</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-red-500">{criticalNodes}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{t('Critical')}</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-500">{offlineNodes}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{t('Offline')}</div>
        </div>
      </div>
      
      <div className="divide-y divide-gray-200 dark:divide-gray-700 max-h-64 overflow-y-auto">
        {nodes.map((node) => (
          <div key={node.id} className="px-5 py-3 flex items-start justify-between">
            <div className="flex min-w-0 flex-col mr-4">
              <div className="flex items-center mb-1">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(node.status)} mr-3`}></div>
                <h4 className="text-sm font-medium truncate">{node.name}</h4>
              </div>
              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                <Clock className="w-3 h-3 mr-1" />
                <span>{node.lastUpdate}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center">
                <ThermometerSun className="w-4 h-4 text-gray-400 mr-1" />
                <span className="text-xs">{node.temperature}°C</span>
              </div>
              <div className="flex items-center">
                <Droplets className="w-4 h-4 text-gray-400 mr-1" />
                <span className="text-xs">{node.humidity}%</span>
              </div>
              <div className="flex items-center">
                {getBatteryIcon(node.batteryLevel)}
                <span className="text-xs ml-1">{node.batteryLevel}%</span>
              </div>
              <div className="flex items-center">
                <Signal className="w-4 h-4 text-gray-400 mr-1" />
                <span className="text-xs">{node.signalStrength}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="px-5 py-3 bg-white dark:bg-[#1e293b] border-t border-gray-200 dark:border-gray-700">
        <Link
          to="/nodes"
          className="text-sm font-medium px-4 py-2 rounded-md bg-ocean-600 text-white hover:bg-ocean-700 hover:ring-2 hover:ring-ocean-300 dark:hover:ring-ocean-800 transition-colors block text-center mt-2 shadow transform hover:scale-105"
        >
          {t('View all nodes')}
        </Link>
      </div>
    </div>
  );
};

export default NodeStatusCard;