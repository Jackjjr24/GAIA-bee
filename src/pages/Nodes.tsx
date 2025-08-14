import React, { useState } from 'react';
import NodesMap from '../components/map/NodesMap';
import { mockNodes } from '../data/mockData';
import { Battery, Signal, Activity, ThermometerSun, Droplets, Wind, Wind as Pressure, DivideIcon as LucideIcon, Zap, CheckCircle, AlertTriangle, XCircle, MinusCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import { useTranslation } from 'react-i18next';

const Nodes: React.FC = () => {
  const { t } = useTranslation();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showNodes, setShowNodes] = useState(false);
  const [expandedNodeId, setExpandedNodeId] = useState<string | null>(null);

  const filteredNodes = filterStatus === 'all'
    ? mockNodes
    : mockNodes.filter(node => node.status === filterStatus);

  const statusCounts = {
    all: mockNodes.length,
    online: mockNodes.filter(node => node.status === 'online').length,
    warning: mockNodes.filter(node => node.status === 'warning').length,
    critical: mockNodes.filter(node => node.status === 'critical').length,
    offline: mockNodes.filter(node => node.status === 'offline').length,
  };

  // Sensor icon mapping
  const sensorIcons: Record<string, { icon: typeof LucideIcon; label: string; getValue: (node: typeof mockNodes[0]) => string | number | boolean }> = {
    temperature: {
      icon: ThermometerSun,
      label: t('Temperature'),
      getValue: (node) => `${node.temperature}°C`
    },
    humidity: {
      icon: Droplets,
      label: t('Humidity'),
      getValue: (node) => `${node.humidity}%`
    },
    pressure: {
      icon: Pressure,
      label: t('Pressure'),
      getValue: (node) => `${node.pressure} hPa`
    },
    airQuality: {
      icon: Wind,
      label: t('Air Quality'),
      getValue: (node) => `${node.airQuality}/100`
    },
    motion: {
      icon: Activity,
      label: t('Motion'),
      getValue: (node) => node.motion ? t('Detected') : t('None')
    },
    battery: {
      icon: Battery,
      label: t('Battery'),
      getValue: (node) => `${node.batteryLevel}%`
    },
    signal: {
      icon: Signal,
      label: t('Signal'),
      getValue: (node) => `${node.signalStrength}%`
    },
    power: {
      icon: Zap,
      label: t('Solar Power'),
      getValue: (node) => `${(Math.random() * 5).toFixed(1)}W`
    },
  };

  return (
    <>
      <Navbar />
      <div className="space-y-6 mt-8">
        <div className="bg-white dark:bg-[#1e293b] rounded-lg shadow-md p-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h1 className="text-2xl font-bold mb-4 md:mb-0">{t('Sensor Nodes')}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <button
              onClick={() => setFilterStatus('all')}
              className={`group px-3 py-1.5 rounded-full text-xs font-medium flex items-center transition-all duration-200 hover:bg-opacity-90 ${
                filterStatus === 'all'
                  ? 'bg-gray-800/90 text-white dark:bg-gray-700/90 shadow-sm'
                  : 'bg-gray-100/50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-gray-700/50'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                {t('All')} <span className="text-gray-400 dark:text-gray-500">({statusCounts.all})</span>
              </span>
            </button>
            <button
              onClick={() => setFilterStatus('online')}
              className={`group px-3 py-1.5 rounded-full text-xs font-medium flex items-center transition-all duration-200 hover:bg-opacity-90 ${
                filterStatus === 'online'
                  ? 'bg-green-500/90 text-white shadow-sm'
                  : 'bg-green-50/50 dark:bg-green-900/20 text-green-600 dark:text-green-400 hover:bg-green-100/50 dark:hover:bg-green-900/30'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                {t('Online')} <span className="text-green-400/70 dark:text-green-500">({statusCounts.online})</span>
              </span>
            </button>
            <button
              onClick={() => setFilterStatus('warning')}
              className={`group px-3 py-1.5 rounded-full text-xs font-medium flex items-center transition-all duration-200 hover:bg-opacity-90 ${
                filterStatus === 'warning'
                  ? 'bg-yellow-500/90 text-white shadow-sm'
                  : 'bg-yellow-50/50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-100/50 dark:hover:bg-yellow-900/30'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse"></span>
                {t('Warning')} <span className="text-yellow-400/70 dark:text-yellow-500">({statusCounts.warning})</span>
              </span>
            </button>
            <button
              onClick={() => setFilterStatus('critical')}
              className={`group px-3 py-1.5 rounded-full text-xs font-medium flex items-center transition-all duration-200 hover:bg-opacity-90 ${
                filterStatus === 'critical'
                  ? 'bg-red-500/90 text-white shadow-sm'
                  : 'bg-red-50/50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100/50 dark:hover:bg-red-900/30'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
                {t('Critical')} <span className="text-red-400/70 dark:text-red-500">({statusCounts.critical})</span>
              </span>
            </button>
            <button
              onClick={() => setFilterStatus('offline')}
              className={`group px-3 py-1.5 rounded-full text-xs font-medium flex items-center transition-all duration-200 hover:bg-opacity-90 ${
                filterStatus === 'offline'
                  ? 'bg-gray-600/90 text-white shadow-sm'
                  : 'bg-gray-100/50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-gray-700/50'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                {t('Offline')} <span className="text-gray-400/70 dark:text-gray-500">({statusCounts.offline})</span>
              </span>
            </button>
          </div>
          <div className="bg-gray-100 dark:bg-gray-900 rounded-lg shadow-md p-4 mb-6">
            <NodesMap nodes={filteredNodes} height="600px" />
          </div>
          <div className="flex justify-center mt-6">
            <button
              className="px-6 py-2 bg-green-600 text-white rounded-md shadow hover:bg-green-700 transition"
              onClick={() => setShowNodes((prev) => !prev)}
            >
              {showNodes ? t('Hide Nodes') : t('Show Nodes')}
            </button>
          </div>
          {showNodes && (
            <div className="mt-8 flex justify-center w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-6 px-2 items-stretch justify-items-center mx-auto" style={{maxWidth: '1400px'}}>
                {filteredNodes.map(node => {
                  const expanded = expandedNodeId === node.id;
                  // Subtle border color based on status
                  const borderColor = node.status === 'online' ? 'border-green-200' : node.status === 'warning' ? 'border-yellow-200' : node.status === 'critical' ? 'border-red-200' : 'border-gray-200';
                  // Status dot color
                  const statusDot = node.status === 'online' ? 'bg-green-500' : node.status === 'warning' ? 'bg-yellow-400' : node.status === 'critical' ? 'bg-red-500' : 'bg-gray-400';
                  // Status badge color
                  const statusBadge = node.status === 'online' ? 'bg-green-100 text-green-800' : node.status === 'warning' ? 'bg-yellow-100 text-yellow-800' : node.status === 'critical' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800';
                  return (
                    <div
                      key={node.id}
                      className={`transition-all duration-200 border ${borderColor} rounded-xl shadow-md flex flex-col bg-white dark:bg-[#232f3e] hover:shadow-lg hover:scale-[1.01]`} 
                      style={{ minHeight: 340, borderWidth: 1 }}
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between px-4 pt-4 pb-2">
                        <div className="flex items-center gap-2">
                          <span className={`w-3 h-3 rounded-full ${statusDot}`}></span>
                          <div>
                            <div className="font-bold text-base leading-tight text-gray-900 dark:text-white">{t(node.name)}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">{t(node.location.description)}</div>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusBadge} border border-transparent`}>{t(node.status)}</span>
                      </div>
                      {/* Info section */}
                      <div className="flex-1 flex flex-col px-4 pt-2 pb-4">
                        <div className="mb-2 text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between">
                          <span>Last update: {node.lastUpdate}</span>
                          <span className="ml-2">ID: {node.id}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-x-3 gap-y-3 mb-2 h-full">
                          {Object.entries(sensorIcons)
                            .filter(([key]) => ['temperature', 'humidity', 'pressure'].includes(key))
                            .map(([key, { icon: Icon, label, getValue }]) => (
                              <div key={key} className="flex items-center space-x-2 bg-gray-50 dark:bg-[#202a36] rounded-lg p-2">
                                <Icon className={`w-5 h-5 ${key === 'temperature' ? 'text-red-400' : key === 'humidity' ? 'text-blue-400' : key === 'pressure' ? 'text-gray-400' : ''}`} />
                                <div>
                                  <div className="text-xs text-gray-600 dark:text-gray-400">{t(label)}</div>
                                  <div className="font-semibold text-gray-900 dark:text-white text-base leading-tight flex items-center">
                                    {getValue(node)}
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                        {/* Air Quality bar at the bottom */}
                        <div className="flex items-center space-x-2 bg-gray-50 dark:bg-[#202a36] rounded-lg p-2 mt-auto">
                          <Wind className="w-5 h-5 text-green-400" />
                          <div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">{t('Air Quality')}</div>
                            <div className="font-semibold text-gray-900 dark:text-white text-base leading-tight flex items-center">
                              {node.airQuality}/100
                              <div className="ml-2 w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div className={`h-2 rounded-full ${node.airQuality > 80 ? 'bg-green-400' : node.airQuality > 50 ? 'bg-yellow-400' : 'bg-red-400'}`} style={{ width: `${node.airQuality}%` }}></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Nodes;