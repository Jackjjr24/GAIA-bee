import React, { useState } from 'react';
import { 
  LineChart, Line, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, 
  AreaChart, Area,
  PieChart, Pie, Cell 
} from 'recharts';
import { mockHistoricalData } from '../data/mockData';
import { Calendar, BarChart2, PieChart as PieChartIcon, ThermometerSun, Droplets, Wind } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Navbar from '../components/layout/Navbar';
import { useTranslation } from 'react-i18next';

const History: React.FC = () => {
  const { t } = useTranslation();
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [chartType, setChartType] = useState<'line' | 'bar' | 'area' | 'pie'>('area');
  
  // Filter data based on selected date range
  const filteredData = (() => {
    switch (dateRange) {
      case '7d':
        return mockHistoricalData.slice(-7);
      case '30d':
        return mockHistoricalData;
      case '90d':
        // For demo purposes, just repeat the data
        return [...mockHistoricalData, ...mockHistoricalData, ...mockHistoricalData].slice(0, 90);
      default:
        return mockHistoricalData;
    }
  })();

  // Aggregated data for pie chart
  const pieData = [
    { name: t('Fire Incidents'), value: filteredData.reduce((sum, item) => sum + item.fires, 0) },
    { name: t('Animal Intrusions'), value: filteredData.reduce((sum, item) => sum + item.animalIntrusions, 0) },
    { name: t('Wood Theft'), value: filteredData.reduce((sum, item) => sum + item.woodTheft, 0) },
  ];
  
  const COLORS = ['#ef4444', '#10b981', '#f97316'];
  
  // Temperature and humidity mock data (for demonstration)
  const temperatureData = filteredData.map((item, i) => ({
    date: item.date,
    temperature: 25 + Math.sin(i / 3) * 5 + Math.random() * 2,
    humidity: 60 + Math.cos(i / 4) * 15 + Math.random() * 5,
  }));

  const handleDownloadPDF = async () => {
    const report = document.getElementById('history-report');
    if (!report) return;
    // Use lower scale for html2canvas and JPEG for smaller PDF size
    const canvas = await html2canvas(report, { scale: 1, useCORS: true });
    // Use JPEG with quality 0.5
    const imgData = canvas.toDataURL('image/jpeg', 0.5);
    // Optionally, you can reduce the PDF page size to A4 landscape for further size reduction
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    // Calculate width/height to fit A4
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    // Scale image to fit page
    pdf.addImage(imgData, 'JPEG', 0, 0, pageWidth, pageHeight);
    pdf.save('history-report.pdf');
  };
  
  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center w-full min-h-screen overflow-y-auto pb-16 mt-8">
        <div className="w-full max-w-6xl mx-auto space-y-8">
          <div id="history-report">
            <div className="bg-white dark:bg-[#232f3e] rounded-2xl shadow-lg p-6 font-bold text-gray-900 dark:text-white mb-8 w-full max-w-6xl mx-auto transition duration-200 hover:shadow-2xl hover:scale-[1.015] focus-within:shadow-2xl focus-within:scale-[1.015]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <h1 className="text-2xl font-bold mb-4 md:mb-0">{t('Historical Data')}</h1>
                
                <div className="flex flex-wrap gap-3">
                  <div className="flex rounded-md overflow-hidden">
                    <button 
                      onClick={() => setDateRange('7d')} 
                      className={`px-3 py-1.5 text-sm ${
                        dateRange === '7d' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {t('7 Days')}
                    </button>
                    <button 
                      onClick={() => setDateRange('30d')} 
                      className={`px-3 py-1.5 text-sm ${
                        dateRange === '30d' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {t('30 Days')}
                    </button>
                    <button 
                      onClick={() => setDateRange('90d')} 
                      className={`px-3 py-1.5 text-sm ${
                        dateRange === '90d' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {t('90 Days')}
                    </button>
                  </div>
                  
                  <div className="flex rounded-md overflow-hidden">
                    <button 
                      onClick={() => setChartType('area')} 
                      className={`px-3 py-1.5 flex items-center text-sm ${
                        chartType === 'area' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <BarChart2 className="w-4 h-4 mr-1" />
                      {t('Area')}
                    </button>
                    <button 
                      onClick={() => setChartType('line')} 
                      className={`px-3 py-1.5 flex items-center text-sm ${
                        chartType === 'line' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <BarChart2 className="w-4 h-4 mr-1" />
                      {t('Line')}
                    </button>
                    <button 
                      onClick={() => setChartType('bar')} 
                      className={`px-3 py-1.5 flex items-center text-sm ${
                        chartType === 'bar' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <BarChart2 className="w-4 h-4 mr-1" />
                      {t('Bar')}
                    </button>
                    <button 
                      onClick={() => setChartType('pie')} 
                      className={`px-3 py-1.5 flex items-center text-sm ${
                        chartType === 'pie' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <PieChartIcon className="w-4 h-4 mr-1" />
                      {t('Summary')}
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center text-gray-700 dark:text-gray-300 mb-2">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span>{t('Showing data for the last')} {dateRange === '7d' ? t('7 days') : dateRange === '30d' ? t('30 days') : t('90 days')}</span>
                </div>
              </div>
              
              <div className="h-80">
                {chartType !== 'pie' ? (
                  <ResponsiveContainer width="100%" height="100%">
                    {chartType === 'area' ? (
                      <AreaChart data={filteredData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1F2937', 
                            borderColor: '#374151',
                            color: 'white'
                          }}
                        />
                        <Legend />
                        <Area type="monotone" dataKey="fires" name={t('Fire Incidents')} stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} />
                        <Area type="monotone" dataKey="rainfall" name={t('Rainfall (mm)')} stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                        <Area type="monotone" dataKey="animalIntrusions" name={t('Animal Intrusions')} stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                        <Area type="monotone" dataKey="woodTheft" name={t('Wood Theft')} stroke="#f97316" fill="#f97316" fillOpacity={0.2} />
                      </AreaChart>
                    ) : chartType === 'line' ? (
                      <LineChart data={filteredData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1F2937', 
                            borderColor: '#374151',
                            color: 'white'
                          }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="fires" name={t('Fire Incidents')} stroke="#ef4444" />
                        <Line type="monotone" dataKey="rainfall" name={t('Rainfall (mm)')} stroke="#3b82f6" />
                        <Line type="monotone" dataKey="animalIntrusions" name={t('Animal Intrusions')} stroke="#10b981" />
                        <Line type="monotone" dataKey="woodTheft" name={t('Wood Theft')} stroke="#f97316" />
                      </LineChart>
                    ) : (
                      <BarChart data={filteredData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1F2937', 
                            borderColor: '#374151',
                            color: 'white'
                          }}
                        />
                        <Legend />
                        <Bar dataKey="fires" name={t('Fire Incidents')} fill="#ef4444" />
                        <Bar dataKey="rainfall" name={t('Rainfall (mm)')} fill="#3b82f6" />
                        <Bar dataKey="animalIntrusions" name={t('Animal Intrusions')} fill="#10b981" />
                        <Bar dataKey="woodTheft" name={t('Wood Theft')} fill="#f97316" />
                      </BarChart>
                    )}
                  </ResponsiveContainer>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                    <div className="flex items-center justify-center">
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {pieData.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium mb-4">{t('Summary Statistics')}</h3>
                      <div className="space-y-4">
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('Total Fire Incidents')}</div>
                          <div className="text-2xl font-bold text-red-500">
                            {pieData[0].value}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('Total Animal Intrusions')}</div>
                          <div className="text-2xl font-bold text-green-500">
                            {pieData[1].value}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('Total Wood Theft')}</div>
                          <div className="text-2xl font-bold text-orange-500">
                            {pieData[2].value}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('Average Rainfall')}</div>
                          <div className="text-2xl font-bold text-blue-500">
                            {(filteredData.reduce((sum, item) => sum + item.rainfall, 0) / filteredData.length).toFixed(2)} mm
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-white dark:bg-[#232f3e] rounded-2xl shadow-lg p-6 font-bold text-gray-900 dark:text-white mb-8 w-full max-w-6xl mx-auto transition duration-200 hover:shadow-2xl hover:scale-[1.015] focus-within:shadow-2xl focus-within:scale-[1.015]">
              <h2 className="text-xl font-bold mb-4">{t('Environmental Metrics')}</h2>
              
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={temperatureData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                    <XAxis dataKey="date" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        borderColor: '#374151',
                        color: 'white'
                      }}
                    />
                    <Legend />
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="temperature" 
                      name={t('Temperature (°C)')} 
                      stroke="#ef4444"
                      strokeWidth={2} 
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="humidity" 
                      name={t('Humidity (%)')} 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-[#202a36] rounded-2xl shadow-lg p-6 font-bold text-gray-900 dark:text-white transition duration-200 hover:shadow-2xl hover:scale-105 focus-within:shadow-2xl focus-within:scale-105">
                  <div className="flex items-center mb-2">
                    <ThermometerSun className="w-5 h-5 text-red-500 mr-2" />
                    <h3 className="font-bold text-lg">{t('Temperature')}</h3>
                  </div>
                  <div className="text-3xl font-extrabold">
                    {temperatureData[temperatureData.length - 1].temperature.toFixed(1)}°C
                  </div>
                  <div className="text-base font-semibold text-gray-700 dark:text-gray-300 mt-1">
                    {t('Avg')}: {(temperatureData.reduce((sum, item) => sum + item.temperature, 0) / temperatureData.length).toFixed(1)}°C
                  </div>
                </div>
                <div className="bg-white dark:bg-[#202a36] rounded-2xl shadow-lg p-6 font-bold text-gray-900 dark:text-white transition duration-200 hover:shadow-2xl hover:scale-105 focus-within:shadow-2xl focus-within:scale-105">
                  <div className="flex items-center mb-2">
                    <Droplets className="w-5 h-5 text-blue-500 mr-2" />
                    <h3 className="font-bold text-lg">{t('Humidity')}</h3>
                  </div>
                  <div className="text-3xl font-extrabold">
                    {temperatureData[temperatureData.length - 1].humidity.toFixed(1)}%
                  </div>
                  <div className="text-base font-semibold text-gray-700 dark:text-gray-300 mt-1">
                    {t('Avg')}: {(temperatureData.reduce((sum, item) => sum + item.humidity, 0) / temperatureData.length).toFixed(1)}%
                  </div>
                </div>
                <div className="bg-white dark:bg-[#202a36] rounded-2xl shadow-lg p-6 font-bold text-gray-900 dark:text-white transition duration-200 hover:shadow-2xl hover:scale-105 focus-within:shadow-2xl focus-within:scale-105">
                  <div className="flex items-center mb-2">
                    <Wind className="w-5 h-5 text-gray-400 mr-2" />
                    <h3 className="font-bold text-lg">{t('Air Quality')}</h3>
                  </div>
                  <div className="text-3xl font-extrabold">
                    {t('Good')}
                  </div>
                  <div className="text-base font-semibold text-gray-700 dark:text-gray-300 mt-1">
                    {t('AQI')}: 42 ({t('Low Pollution')})
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center w-full mt-8">
          <button
            onClick={handleDownloadPDF}
            className="px-6 py-2 bg-green-600 text-white rounded-md shadow hover:bg-green-700 transition font-bold"
          >
            {t('Download Report')}
          </button>
        </div>
      </div>
    </>
  );
};

export default History;