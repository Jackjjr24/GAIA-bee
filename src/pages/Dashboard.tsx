import React from 'react';
import WeatherCard from '../components/dashboard/WeatherCard';
import AlertsCard from '../components/dashboard/AlertsCard';
import NodeStatusCard from '../components/dashboard/NodeStatusCard';
import HistoricDataChart from '../components/dashboard/HistoricDataChart';
import EnergyUsageChart from '../components/dashboard/EnergyUsageChart';
import NodesMap from '../components/map/NodesMap';
import { mockNodes, mockWeather, mockHistoricalData, mockEnergyData } from '../data/mockData';
import { AlertProvider } from '../context/AlertContext';
import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/layout/HeroSection';

const Dashboard: React.FC = () => {
  return (
    <AlertProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 font-sans">
        <Navbar />
        <HeroSection />
        <div className="space-y-6 max-w-7xl mx-auto px-4 py-8 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <NodesMap nodes={mockNodes} height="300px" />
            </div>
            <div>
              <WeatherCard weather={mockWeather} />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <HistoricDataChart data={mockHistoricalData} />
            </div>
            <div>
              <AlertsCard />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <EnergyUsageChart data={mockEnergyData} />
            </div>
            <div>
              <NodeStatusCard nodes={mockNodes} />
            </div>
          </div>
        </div>
      </div>
    </AlertProvider>
  );
};

export default Dashboard;