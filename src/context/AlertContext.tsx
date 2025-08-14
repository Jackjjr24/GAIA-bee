import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockAlerts } from '../data/mockData';

export type Alert = {
  id: string;
  title: string;
  description: string;
  type: 'fire' | 'animal' | 'theft' | 'system' | 'weather';
  severity: 'low' | 'medium' | 'high' | 'critical';
  time: string;
  location: string;
  read: boolean;
  nodeId?: string;
};

type AlertContextType = {
  alerts: Alert[];
  addAlert: (alert: Omit<Alert, 'id' | 'time' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAlert: (id: string) => void;
};

const AlertContext = createContext<AlertContextType>({
  alerts: [],
  addAlert: () => {},
  markAsRead: () => {},
  markAllAsRead: () => {},
  clearAlert: () => {},
});

export const useAlerts = () => useContext(AlertContext);

export const AlertProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  // Simulate receiving new alerts
  useEffect(() => {
    const interval = setInterval(() => {
      // 10% chance of receiving a new alert
      if (Math.random() < 0.1) {
        const types = ['fire', 'animal', 'theft', 'system', 'weather'] as const;
        const severities = ['low', 'medium', 'high', 'critical'] as const;
        
        const newAlert: Alert = {
          id: Date.now().toString(),
          title: `New ${types[Math.floor(Math.random() * types.length)]} alert`,
          description: 'Automatic system detection triggered an alert',
          type: types[Math.floor(Math.random() * types.length)],
          severity: severities[Math.floor(Math.random() * severities.length)],
          time: new Date().toLocaleTimeString(),
          location: 'Node ' + Math.floor(Math.random() * 10 + 1),
          read: false,
          nodeId: 'node' + Math.floor(Math.random() * 10 + 1)
        };
        
        setAlerts(prev => [newAlert, ...prev].slice(0, 100)); // Keep only last 100 alerts
      }
    }, 30000); // Check every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  const addAlert = (alert: Omit<Alert, 'id' | 'time' | 'read'>) => {
    const newAlert: Alert = {
      ...alert,
      id: Date.now().toString(),
      time: new Date().toLocaleTimeString(),
      read: false,
    };
    
    setAlerts(prev => [newAlert, ...prev]);
  };

  const markAsRead = (id: string) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === id ? { ...alert, read: true } : alert
      )
    );
  };

  const markAllAsRead = () => {
    setAlerts(prev => 
      prev.map(alert => ({ ...alert, read: true }))
    );
  };

  const clearAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  return (
    <AlertContext.Provider value={{ alerts, addAlert, markAsRead, markAllAsRead, clearAlert }}>
      {children}
    </AlertContext.Provider>
  );
};