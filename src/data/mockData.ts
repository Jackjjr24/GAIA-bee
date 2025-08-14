import { Alert } from '../context/AlertContext';

export type SensorNode = {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    description: string;
  };
  status: 'online' | 'offline' | 'warning' | 'critical';
  batteryLevel: number;
  signalStrength: number; // percentage
  lastUpdate: string; // timestamp
  temperature: number;
  humidity: number;
  pressure: number;
  airQuality: number; // 0-100
  light: number; // lux
  motion: boolean;
  rainfall: number; // mm
};

export type WeatherData = {
  location: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  rainfall: number;
  forecast: {
    day: string;
    condition: string;
    high: number;
    low: number;
    rainChance: number;
  }[];
};

export type HistoricalData = {
  date: string;
  fires: number;
  rainfall: number;
  animalIntrusions: number;
  woodTheft: number;
};

export type EnergyUsage = {
  date: string;
  batteryLevel: number;
  solarCharging: number;
  dataTransmitted: number;
};

// Mock Sensor Nodes
export const mockNodes: SensorNode[] = [
  {
    id: 'node1',
    name: 'Eastern Boundary Node 1',
    location: {
      lat: 12.7307,
      lng: 77.8826,
      description: 'Eastern forest boundary',
    },
    status: 'online',
    batteryLevel: 87,
    signalStrength: 92,
    lastUpdate: '2 mins ago',
    temperature: 29.4,
    humidity: 76,
    pressure: 1008,
    airQuality: 85,
    light: 3200,
    motion: false,
    rainfall: 0,
  },
  {
    id: 'node2',
    name: 'Northern Hill Node 2',
    location: {
      lat: 12.7587,
      lng: 77.8456,
      description: 'Northern hill viewpoint',
    },
    status: 'warning',
    batteryLevel: 32,
    signalStrength: 65,
    lastUpdate: '15 mins ago',
    temperature: 27.8,
    humidity: 81,
    pressure: 1005,
    airQuality: 91,
    light: 2800,
    motion: false,
    rainfall: 0.2,
  },
  {
    id: 'node3',
    name: 'Western Stream Node 3',
    location: {
      lat: 12.7107,
      lng: 77.8126,
      description: 'By the western stream',
    },
    status: 'online',
    batteryLevel: 95,
    signalStrength: 88,
    lastUpdate: '1 min ago',
    temperature: 26.2,
    humidity: 88,
    pressure: 1008,
    airQuality: 96,
    light: 2100,
    motion: true,
    rainfall: 0.5,
  },
  {
    id: 'node4',
    name: 'Southern Gateway Node 4',
    location: {
      lat: 12.6907,
      lng: 77.8556,
      description: 'Southern forest entrance',
    },
    status: 'offline',
    batteryLevel: 0,
    signalStrength: 0,
    lastUpdate: '2 days ago',
    temperature: 0,
    humidity: 0,
    pressure: 0,
    airQuality: 0,
    light: 0,
    motion: false,
    rainfall: 0,
  },
  {
    id: 'node5',
    name: 'Central Clearing Node 5',
    location: {
      lat: 12.7207,
      lng: 77.8456,
      description: 'Central forest clearing',
    },
    status: 'online',
    batteryLevel: 78,
    signalStrength: 95,
    lastUpdate: '5 mins ago',
    temperature: 28.6,
    humidity: 72,
    pressure: 1007,
    airQuality: 88,
    light: 4500,
    motion: false,
    rainfall: 0,
  },
  {
    id: 'node6',
    name: 'Northeast Ridge Node 6',
    location: {
      lat: 12.7407,
      lng: 77.8756,
      description: 'Northeast ridge point',
    },
    status: 'critical',
    batteryLevel: 12,
    signalStrength: 28,
    lastUpdate: '45 mins ago',
    temperature: 32.1,
    humidity: 62,
    pressure: 1004,
    airQuality: 75,
    light: 5200,
    motion: false,
    rainfall: 0,
  },
];

// Mock Weather Data
export const mockWeather: WeatherData = {
  location: 'Hosur, Tamil Nadu',
  temperature: 28.5,
  humidity: 75,
  windSpeed: 8,
  windDirection: 'NE',
  rainfall: 2.5,
  forecast: [
    {
      day: 'Mon',
      condition: 'Partly Cloudy',
      high: 30,
      low: 22,
      rainChance: 20,
    },
    {
      day: 'Tue',
      condition: 'Sunny',
      high: 32,
      low: 23,
      rainChance: 0,
    },
    {
      day: 'Wed',
      condition: 'Thunderstorms',
      high: 29,
      low: 24,
      rainChance: 80,
    },
    {
      day: 'Thu',
      condition: 'Rain',
      high: 27,
      low: 22,
      rainChance: 90,
    },
    {
      day: 'Fri',
      condition: 'Partly Cloudy',
      high: 30,
      low: 23,
      rainChance: 30,
    },
  ],
};

// Mock Historical Data (30 days)
export const mockHistoricalData: HistoricalData[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - 29 + i);
  
  return {
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    fires: Math.random() > 0.9 ? Math.floor(Math.random() * 2) + 1 : 0,
    rainfall: Math.random() * 10,
    animalIntrusions: Math.floor(Math.random() * 5),
    woodTheft: Math.random() > 0.85 ? Math.floor(Math.random() * 2) + 1 : 0,
  };
});

// Mock Alerts
export const mockAlerts: Alert[] = [
  {
    id: '1',
    title: 'High Temperature Detected',
    description: 'Unusually high temperature detected in Eastern Sector, potential fire risk.',
    type: 'fire',
    severity: 'high',
    time: '10:45 AM',
    location: 'Node 1 - Eastern Boundary',
    read: false,
    nodeId: 'node1'
  },
  {
    id: '2',
    title: 'Motion Detected',
    description: 'Multiple motion events detected near the western stream, possible animal activity.',
    type: 'animal',
    severity: 'medium',
    time: 'Yesterday, 8:30 PM',
    location: 'Node 3 - Western Stream',
    read: true,
    nodeId: 'node3'
  },
  {
    id: '3',
    title: 'Node Battery Critical',
    description: 'Node 6 battery level critically low (12%). Requires maintenance.',
    type: 'system',
    severity: 'critical',
    time: 'Yesterday, 2:15 PM',
    location: 'Node 6 - Northeast Ridge',
    read: false,
    nodeId: 'node6'
  },
  {
    id: '4',
    title: 'Node Offline',
    description: 'Node 4 has gone offline. Last transmission was 2 days ago.',
    type: 'system',
    severity: 'high',
    time: '2 days ago',
    location: 'Node 4 - Southern Gateway',
    read: true,
    nodeId: 'node4'
  },
  {
    id: '5',
    title: 'Heavy Rainfall Alert',
    description: 'Heavy rainfall detected (15mm/hr). Potential for flash flooding in low-lying areas.',
    type: 'weather',
    severity: 'medium',
    time: '3 days ago',
    location: 'All Nodes',
    read: true
  },
];

// Mock Energy Usage
export const mockEnergyData: EnergyUsage[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - 29 + i);
  
  return {
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    batteryLevel: 60 + Math.random() * 30,
    solarCharging: Math.random() * 5,
    dataTransmitted: Math.floor(Math.random() * 500) + 100,
  };
});