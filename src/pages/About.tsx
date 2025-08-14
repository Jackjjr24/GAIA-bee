import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const About: React.FC = () => {
  const { t } = useTranslation();
  
  const partners = [
    {
      name: "IEEE EPICS",
      logo: "logo/ieee epics logo.png",
      description: "Engineering Projects In Community Service"
    },
    {
      name: "IEEE SA",
      logo: "logo/IEEE_SA_logo.png",
      description: "Standards Association"
    },
    {
      name: "Kenneth Anderson Nature Society",
      logo: "logo/KANS_NGO_LOGO.png",
      description: "Wildlife Conservation"
    },
    {
      name: "Sri Ram Engineering College",
      logo: "logo/SEC-LOGO.webp",
      description: "Technical Education Partner"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="relative h-64 overflow-hidden">
          <img 
            src="https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg" 
            alt="Forest canopy" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 flex items-end">
            <div className="p-8 text-white">
              <h1 className="text-4xl font-bold mb-2">{t('GAIA Forest Monitoring System')}</h1>
              <p className="text-lg">{t('Protecting our forests through technology and innovation')}</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold mb-4">{t('Our Mission')}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t('GAIA is dedicated to preserving and protecting forest ecosystems through advanced monitoring technology. Our system combines IoT sensors, real-time analytics, and AI to detect and prevent environmental threats while promoting sustainable forest management.')}
            </p>

            <h2 className="text-2xl font-bold mb-4">{t('Key Features')}</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-ocean-50 dark:bg-ocean-900/20 p-6 rounded-lg transition-transform duration-200 hover:scale-105 hover:shadow-lg">
                <h3 className="font-bold mb-2">{t('Real-time Monitoring')}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t('24/7 surveillance of forest conditions including temperature, humidity, and air quality')}
                </p>
              </div>
              <div className="bg-ocean-50 dark:bg-ocean-900/20 p-6 rounded-lg transition-transform duration-200 hover:scale-105 hover:shadow-lg">
                <h3 className="font-bold mb-2">{t('Early Warning System')}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t('Immediate alerts for fire, illegal activities, and environmental threats')}
                </p>
              </div>
              <div className="bg-ocean-50 dark:bg-ocean-900/20 p-6 rounded-lg transition-transform duration-200 hover:scale-105 hover:shadow-lg">
                <h3 className="font-bold mb-2">{t('Data Analytics')}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t('Advanced analytics and reporting for informed decision-making')}
                </p>
              </div>
              <div className="bg-ocean-50 dark:bg-ocean-900/20 p-6 rounded-lg transition-transform duration-200 hover:scale-105 hover:shadow-lg">
                <h3 className="font-bold mb-2">{t('Wildlife Protection')}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t('Monitoring and tracking of wildlife movement patterns')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden p-8">
        <h2 className="text-2xl font-bold mb-6">{t('Our Partners')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {partners.map((partner) => (
            partner.name === "IEEE EPICS" ? (
              <a
                key={partner.name}
                href="https://epics.ieee.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center transition-transform duration-200 hover:scale-105 hover:shadow-lg group block focus:outline-none focus:ring-2 focus:ring-ocean-400"
                tabIndex={0}
              >
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-3 transition-colors duration-200 group-hover:bg-ocean-100 dark:group-hover:bg-ocean-900/40">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="w-24 h-24 object-contain mx-auto"
                  />
                </div>
                <h3 className="font-bold mb-1 group-hover:text-ocean-600 dark:group-hover:text-ocean-300 transition-colors duration-200">{t(partner.name)}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-ocean-700 dark:group-hover:text-ocean-200 transition-colors duration-200">{t(partner.description)}</p>
              </a>
            ) : partner.name === "IEEE SA" ? (
              <a
                key={partner.name}
                href="https://standards.ieee.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center transition-transform duration-200 hover:scale-105 hover:shadow-lg group block focus:outline-none focus:ring-2 focus:ring-ocean-400"
                tabIndex={0}
              >
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-3 transition-colors duration-200 group-hover:bg-ocean-100 dark:group-hover:bg-ocean-900/40">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="w-24 h-24 object-contain mx-auto"
                  />
                </div>
                <h3 className="font-bold mb-1 group-hover:text-ocean-600 dark:group-hover:text-ocean-300 transition-colors duration-200">{t(partner.name)}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-ocean-700 dark:group-hover:text-ocean-200 transition-colors duration-200">{t(partner.description)}</p>
              </a>
            ) : partner.name === "Kenneth Anderson Nature Society" ? (
              <a
                key={partner.name}
                href="https://kans.org.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center transition-transform duration-200 hover:scale-105 hover:shadow-lg group block focus:outline-none focus:ring-2 focus:ring-ocean-400"
                tabIndex={0}
              >
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-3 transition-colors duration-200 group-hover:bg-ocean-100 dark:group-hover:bg-ocean-900/40">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="w-24 h-24 object-contain mx-auto"
                  />
                </div>
                <h3 className="font-bold mb-1 group-hover:text-ocean-600 dark:group-hover:text-ocean-300 transition-colors duration-200">{t(partner.name)}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-ocean-700 dark:group-hover:text-ocean-200 transition-colors duration-200">{t(partner.description)}</p>
              </a>
            ) : partner.name === "Sri Ram Engineering College" ? (
              <a
                key={partner.name}
                href="https://sairam.edu.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center transition-transform duration-200 hover:scale-105 hover:shadow-lg group block focus:outline-none focus:ring-2 focus:ring-ocean-400"
                tabIndex={0}
              >
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-3 transition-colors duration-200 group-hover:bg-ocean-100 dark:group-hover:bg-ocean-900/40">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="w-24 h-24 object-contain mx-auto"
                  />
                </div>
                <h3 className="font-bold mb-1 group-hover:text-ocean-600 dark:group-hover:text-ocean-300 transition-colors duration-200">{t(partner.name)}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-ocean-700 dark:group-hover:text-ocean-200 transition-colors duration-200">{t(partner.description)}</p>
              </a>
            ) : (
              <div
                key={partner.name}
                className="text-center transition-transform duration-200 hover:scale-105 hover:shadow-lg group"
              >
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-3 transition-colors duration-200 group-hover:bg-ocean-100 dark:group-hover:bg-ocean-900/40">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="w-24 h-24 object-contain mx-auto"
                  />
                </div>
                <h3 className="font-bold mb-1 group-hover:text-ocean-600 dark:group-hover:text-ocean-300 transition-colors duration-200">{t(partner.name)}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-ocean-700 dark:group-hover:text-ocean-200 transition-colors duration-200">{t(partner.description)}</p>
              </div>
            )
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden p-8">
        <h2 className="text-2xl font-bold mb-6">{t('Contact Us')}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex items-start">
            <Mail className="w-5 h-5 text-ocean-600 mt-1 mr-3" />
            <div>
              <h3 className="font-bold mb-1">{t('Email')}</h3>
              <p className="text-gray-600 dark:text-gray-400">contact@gaia-monitoring.com</p>
            </div>
          </div>
          <div className="flex items-start">
            <Phone className="w-5 h-5 text-ocean-600 mt-1 mr-3" />
            <div>
              <h3 className="font-bold mb-1">{t('Phone')}</h3>
              <p className="text-gray-600 dark:text-gray-400">+91 44 2345 6789</p>
            </div>
          </div>
          <div className="flex items-start">
            <MapPin className="w-5 h-5 text-ocean-600 mt-1 mr-3" />
            <div>
              <h3 className="font-bold mb-1">{t('Address')}</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {t('Chennai, Tamil Nadu')}<br />
                {t('India')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;