import React from 'react';
import { EnergyUsage } from '../../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useTranslation } from 'react-i18next';

interface EnergyUsageChartProps {
  data: EnergyUsage[];
}

const EnergyUsageChart: React.FC<EnergyUsageChartProps> = ({ data }) => {
  const { t } = useTranslation();
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium">{t('Energy Usage & Data Transfer')}</h3>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data.slice(-14)} // Last 14 days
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
              yAxisId="left"
              tick={{ fontSize: 12 }} 
              tickMargin={10}
              stroke="#6B7280"
              domain={[0, 100]}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              tick={{ fontSize: 12 }} 
              tickMargin={10}
              stroke="#6B7280"
              domain={[0, 'dataMax + 100']}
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
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="batteryLevel" 
              name={t('Battery Level (%)')}
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="solarCharging" 
              name={t('Solar Charging (W)')}
              stroke="#f59e0b" 
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="dataTransmitted" 
              name={t('Data Transmitted (KB)')}
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EnergyUsageChart;