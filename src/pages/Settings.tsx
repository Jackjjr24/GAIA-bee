import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Bell, Users, Shield, Zap, Server, Settings as SettingsIcon, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

const Settings: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('general');
  const { t } = useTranslation();
  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    alertThreshold: 'medium',
  });
  const [systemSettings, setSystemSettings] = useState({
    dataRetentionDays: 90,
    refreshInterval: 5,
    autoReconnect: true,
  });
  
  const handleNotificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked, value } = e.target;
    setNotificationSettings({
      ...notificationSettings,
      [name]: type === 'checkbox' ? checked : value,
    });
  };
  
  const handleSystemSettingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, type, checked, value } = e.target as HTMLInputElement;
    setSystemSettings({
      ...systemSettings,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-2xl font-bold">{t('Settings')}</h1>
        </div>
        
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-64 border-r border-gray-200 dark:border-gray-700">
            <nav className="p-4">
              <ul className="space-y-1">
                <li>
                  <button 
                    onClick={() => setActiveTab('general')}
                    className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                      activeTab === 'general' 
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300' 
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <SettingsIcon className="w-5 h-5 mr-3" />
                    <span>{t('General')}</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('notifications')}
                    className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                      activeTab === 'notifications' 
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300' 
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Bell className="w-5 h-5 mr-3" />
                    <span>{t('Notifications')}</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('users')}
                    className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                      activeTab === 'users' 
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300' 
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Users className="w-5 h-5 mr-3" />
                    <span>{t('Users')}</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('security')}
                    className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                      activeTab === 'security' 
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300' 
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Shield className="w-5 h-5 mr-3" />
                    <span>{t('Security')}</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('system')}
                    className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                      activeTab === 'system' 
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300' 
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Server className="w-5 h-5 mr-3" />
                    <span>{t('System')}</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('api')}
                    className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                      activeTab === 'api' 
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300' 
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Zap className="w-5 h-5 mr-3" />
                    <span>{t('API Tokens')}</span>
                  </button>
                </li>
              </ul>
            </nav>
          </div>
          
          <div className="flex-1 p-6">
            {activeTab === 'general' && (
              <div>
                <h2 className="text-xl font-bold mb-6">{t('General Settings')}</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4">{t('Appearance')}</h3>
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <div className="font-bold text-gray-800 dark:text-gray-100">{t('Dark Mode')}</div>
                        <div className="text-sm text-gray-700 dark:text-gray-300">{t('Enable dark mode for the dashboard')}</div>
                      </div>
                      <div>
                        <label className="inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="sr-only peer"
                            checked={isDarkMode}
                            onChange={toggleTheme}
                          />
                          <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-4">{t('Language and Region')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          {t('Language')}
                        </label>
                        <div className="relative">
                          <select
                            className="w-full appearance-none rounded-lg border border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 shadow focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 py-2 pl-3 pr-10 text-sm transition-all duration-200 hover:border-green-400 dark:hover:border-green-400 hover:bg-white/90 dark:hover:bg-gray-800/90"
                            onChange={e => i18n.changeLanguage(e.target.value)}
                          >
                            <option value="en">{t('English')}</option>
                            <option value="ta">{t('Tamil')}</option>
                            <option value="hi">{t('Hindi')}</option>
                            <option value="te">{t('Telugu')}</option>
                            <option value="kn">{t('Kannada')}</option>
                          </select>
                          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400 dark:text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          {t('Time Zone')}
                        </label>
                        <div className="relative">
                          <select
                            className="w-full appearance-none rounded-lg border border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 shadow focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 py-2 pl-3 pr-10 text-sm transition-all duration-200 hover:border-green-400 dark:hover:border-green-400 hover:bg-white/90 dark:hover:bg-gray-800/90"
                          >
                            <option value="IST">{t('India Standard Time (GMT+5:30)')}</option>
                            <option value="UTC">{t('Coordinated Universal Time (GMT)')}</option>
                            <option value="EST">{t('Eastern Standard Time (GMT-5)')}</option>
                          </select>
                          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400 dark:text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                      {t('Save Changes')}
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-xl font-bold mb-6">{t('Notification Settings')}</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4">{t('Alert Channels')}</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div>
                          <div className="font-medium">{t('Email Alerts')}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('Receive alerts via email')}</div>
                        </div>
                        <div>
                          <label className="inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              name="emailAlerts"
                              className="sr-only peer"
                              checked={notificationSettings.emailAlerts}
                              onChange={handleNotificationChange}
                            />
                            <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                          </label>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div>
                          <div className="font-medium">{t('SMS Alerts')}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('Receive alerts via SMS')}</div>
                        </div>
                        <div>
                          <label className="inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              name="smsAlerts"
                              className="sr-only peer"
                              checked={notificationSettings.smsAlerts}
                              onChange={handleNotificationChange}
                            />
                            <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                          </label>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div>
                          <div className="font-medium">{t('Push Notifications')}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('Receive push notifications in browser')}</div>
                        </div>
                        <div>
                          <label className="inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              name="pushNotifications"
                              className="sr-only peer"
                              checked={notificationSettings.pushNotifications}
                              onChange={handleNotificationChange}
                            />
                            <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-4">{t('Alert Preferences')}</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          {t('Alert Threshold')}
                        </label>
                        <div className="relative w-full max-w-md">
                          <select 
                            name="alertThreshold"
                            value={notificationSettings.alertThreshold}
                            onChange={e => setNotificationSettings({...notificationSettings, alertThreshold: e.target.value})}
                            className="block w-full appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 py-2 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                          >
                            <option value="low">{t('Low (All Alerts)')}</option>
                            <option value="medium">{t('Medium (Medium and Above)')}</option>
                            <option value="high">{t('High (High and Critical Only)')}</option>
                            <option value="critical">{t('Critical Only')}</option>
                          </select>
                          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 dark:text-gray-300">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                      {t('Save Changes')}
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'system' && (
              <div>
                <h2 className="text-xl font-bold mb-6">{t('System Settings')}</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4">{t('Data Settings')}</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          {t('Data Retention Period (days)')}
                        </label>
                        <input 
                          type="number" 
                          name="dataRetentionDays"
                          value={systemSettings.dataRetentionDays}
                          onChange={handleSystemSettingChange}
                          min="1"
                          max="365"
                          className="block w-full appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 py-2 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          {t('Data Refresh Interval (minutes)')}
                        </label>
                        <input 
                          type="number" 
                          name="refreshInterval"
                          value={systemSettings.refreshInterval}
                          onChange={handleSystemSettingChange}
                          min="1"
                          max="60"
                          className="block w-full appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 py-2 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-4">{t('Connection Settings')}</h3>
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <div className="font-medium">{t('Auto Reconnect')}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{t('Automatically reconnect to nodes when connection is lost')}</div>
                      </div>
                      <div>
                        <label className="inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            name="autoReconnect"
                            className="sr-only peer"
                            checked={systemSettings.autoReconnect}
                            onChange={handleSystemSettingChange}
                          />
                          <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                      {t('Save Changes')}
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'users' && (
              <div>
                <h2 className="text-xl font-bold mb-6">{t('User Management')}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{t('Manage user accounts and permissions.')}</p>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          {t('Name')}
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          {t('Role')}
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          {t('Status')}
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          {t('Last Active')}
                        </th>
                        <th scope="col" className="relative px-6 py-3">
                          <span className="sr-only">{t('Edit')}</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-700">
                              AR
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium">{t('Arun Rajkumar')}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{t('arun@example.com')}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">{t('Administrator')}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                            {t('Active')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {t('Just now')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <a href="#" className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300">{t('Edit')}</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-700">
                              SM
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium">{t('Sundar Mani')}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{t('sundar@example.com')}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">{t('Forest Officer')}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                            {t('Active')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {t('3 hours ago')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <a href="#" className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300">{t('Edit')}</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-700">
                              PK
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium">{t('Priya Kumar')}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{t('priya@example.com')}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">{t('Technician')}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                            {t('Inactive')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {t('2 days ago')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <a href="#" className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300">{t('Edit')}</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-6">
                  <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {t('Add User')}
                    </span>
                  </button>
                </div>
              </div>
            )}
            
            {activeTab === 'api' && (
              <div>
                <h2 className="text-xl font-bold mb-6">{t('API Tokens')}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{t('Manage API tokens for external integrations.')}</p>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          {t('Token Name')}
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          {t('Last Used')}
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          {t('Created')}
                        </th>
                        <th scope="col" className="relative px-6 py-3">
                          <span className="sr-only">{t('Edit')}</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium">{t('Mobile App Token')}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {t('Today, 10:23 AM')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {t('Apr 12, 2025')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <a href="#" className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300">{t('Revoke')}</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium">{t('Weather Station Integration')}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {t('Yesterday, 3:45 PM')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {t('Mar 28, 2025')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <a href="#" className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300">{t('Revoke')}</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-6">
                  <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                    <span className="flex items-center">
                      <Send className="w-4 h-4 mr-2" />
                      {t('Create API Token')}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;