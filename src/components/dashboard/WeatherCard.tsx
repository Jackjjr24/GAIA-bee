import React from 'react';
import { Cloud, CloudRain, Sun, CloudLightning, Droplets } from 'lucide-react';
import { WeatherData } from '../../data/mockData';
import { useTranslation } from 'react-i18next';

interface WeatherCardProps {
  weather: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  const { t } = useTranslation();
  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return <Sun className="w-8 h-8 text-yellow-500" />;
      case 'partly cloudy':
        return <Cloud className="w-8 h-8 text-gray-400" />;
      case 'rain':
        return <CloudRain className="w-8 h-8 text-blue-400" />;
      case 'thunderstorms':
        return <CloudLightning className="w-8 h-8 text-purple-500" />;
      default:
        return <Cloud className="w-8 h-8 text-gray-400" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium">{t('Weather Forecast')}</h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">{weather.location}</span>
      </div>
      
      <div className="flex items-center mb-6">
        <div className="flex-1">
          <div className="flex items-center">
            <span className="text-3xl font-bold">{weather.temperature}°C</span>
            <div className="ml-4 flex items-center text-gray-500 dark:text-gray-400">
              <Droplets className="w-4 h-4 mr-1" />
              <span>{weather.humidity}%</span>
            </div>
          </div>
          <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t('Wind')}: {weather.windSpeed} km/h {weather.windDirection}
          </div>
          <div className="mt-1 text-sm text-green-600 dark:text-green-400">
            {t('Rainfall')}: {weather.rainfall} mm
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-5 gap-2 border-t border-gray-200 dark:border-gray-700 pt-4">
        {weather.forecast.map((day, index) => (
          <div key={index} className="text-center">
            <div className="text-sm font-medium">{t(day.day)}</div>
            <div className="my-2 flex justify-center">
              {getWeatherIcon(day.condition)}
            </div>
            <div className="flex justify-between text-xs px-1">
              <span className="text-gray-500 dark:text-gray-400">{day.low}°</span>
              <span>{day.high}°</span>
            </div>
            <div className="text-xs text-blue-500 mt-1">{day.rainChance}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherCard;