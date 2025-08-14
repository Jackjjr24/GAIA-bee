import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const HeroSection: React.FC = () => {
  const { t } = useTranslation();
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-24 md:py-32 mb-8 animate-fade-in">
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-br from-ocean-100 via-blue-100 to-green-100 dark:from-ocean-900/40 dark:to-green-900/40 rounded-3xl"></div>
      </div>
      <h1 className="relative text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-4 drop-shadow-lg tracking-tight">
        {t('Welcome to GAIA')}
      </h1>
      <p className="relative text-lg md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mb-8">
        {t('A modern, elegant platform for real-time forest monitoring, environmental data, and smart alerts.')}
      </p>
      <Link to="/nodes" className="relative inline-block px-8 py-3 rounded-full bg-ocean-600 text-white font-semibold text-lg shadow-lg hover:bg-ocean-700 hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-ocean-300 dark:focus:ring-ocean-800">
        {t('Explore Sensor Nodes')}
      </Link>
    </section>
  );
};

export default HeroSection; 