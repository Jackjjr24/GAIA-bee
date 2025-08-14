import React, { useState } from 'react';
import { HistoricalData } from '../../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useTranslation } from 'react-i18next';

interface HistoricDataChartProps {
  data: HistoricalData[];
}

type MetricType = 'fires' | 'rainfall' | 'animalIntrusions' | 'woodTheft';

const HistoricDataChart: React.FC<HistoricDataChartProps> = ({ data }) => {
  const [selectedMetrics, setSelectedMetrics] = useState<MetricType[]>(['fires', 'rainfall']);
  const { t } = useTranslation();
  
  const metrics: { id: MetricType; name: string; color: string }[] = [
    { id: 'fires', name: t('Fire Incidents'), color: '#ef4444' },
    { id: 'rainfall', name: t('Rainfall (mm)'), color: '#3b82f6' },
    { id: 'animalIntrusions', name: t('Animal Intrusions'), color: '#10b981' },
    { id: 'woodTheft', name: t('Wood Theft'), color: '#f97316' },
  ];
  
  const toggleMetric = (metric: MetricType) => {
    if (selectedMetrics.includes(metric)) {
      setSelectedMetrics(selectedMetrics.filter(m => m !== metric));
    } else {
      setSelectedMetrics([...selectedMetrics, metric]);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium">{t('Historical Data (30 Days)')}</h3>
        <div className="flex items-center space-x-3">
          {metrics.map((metric) => (
            <button
              key={metric.id}
              onClick={() => toggleMetric(metric.id)}
              className={`px-3 py-1 text-xs rounded-full transition-transform duration-200 hover:scale-105 hover:shadow-md
                ${selectedMetrics.includes(metric.id)
                  ? ''
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}
              `}
              style={{ backgroundColor: selectedMetrics.includes(metric.id) ? metric.color : undefined, color: selectedMetrics.includes(metric.id) ? '#fff' : undefined }}
            >
              {metric.name}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }} 
              tickMargin={10}
              stroke="#6B7280"
            />
            <YAxis 
              tick={{ fontSize: 12 }} 
              tickMargin={10}
              stroke="#6B7280"
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                borderColor: '#374151',
                color: 'white'
              }}
              itemStyle={{ color: 'white' }}
              labelStyle={{ color: 'white', fontWeight: 'bold' }}
            />
            <Legend />
            {selectedMetrics.includes('fires') && (
              <Area 
                type="monotone" 
                dataKey="fires" 
                name={t('Fire Incidents')}
                stroke="#ef4444" 
                fill="#ef4444" 
                fillOpacity={0.2}
                activeDot={{ r: 6 }}
              />
            )}
            {selectedMetrics.includes('rainfall') && (
              <Area 
                type="monotone" 
                dataKey="rainfall" 
                name={t('Rainfall (mm)')}
                stroke="#3b82f6" 
                fill="#3b82f6" 
                fillOpacity={0.2}
                activeDot={{ r: 6 }}
              />
            )}
            {selectedMetrics.includes('animalIntrusions') && (
              <Area 
                type="monotone" 
                dataKey="animalIntrusions" 
                name={t('Animal Intrusions')}
                stroke="#10b981" 
                fill="#10b981" 
                fillOpacity={0.2}
                activeDot={{ r: 6 }}
              />
            )}
            {selectedMetrics.includes('woodTheft') && (
              <Area 
                type="monotone" 
                dataKey="woodTheft" 
                name={t('Wood Theft')}
                stroke="#f97316" 
                fill="#f97316" 
                fillOpacity={0.2}
                activeDot={{ r: 6 }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HistoricDataChart;