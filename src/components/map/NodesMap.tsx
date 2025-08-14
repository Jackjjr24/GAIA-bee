import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { SensorNode } from '../../data/mockData';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for Leaflet marker icons
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface NodesMapProps {
  nodes: SensorNode[];
  height?: string;
}

// Custom marker icons based on node status
const createStatusIcon = (status: SensorNode['status']) => {
  let color = '#000';
  switch (status) {
    case 'online': color = '#10b981'; break; // green
    case 'warning': color = '#f59e0b'; break; // amber
    case 'critical': color = '#ef4444'; break; // red
    case 'offline': color = '#6b7280'; break; // gray
  }

  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white;"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};

// Map center adjustment component
const MapCenterAdjuster: React.FC<{ nodes: SensorNode[] }> = ({ nodes }) => {
  const map = useMap();
  
  React.useEffect(() => {
    if (nodes.length > 0) {
      const lats = nodes.map(node => node.location.lat);
      const lngs = nodes.map(node => node.location.lng);
      
      const minLat = Math.min(...lats);
      const maxLat = Math.max(...lats);
      const minLng = Math.min(...lngs);
      const maxLng = Math.max(...lngs);
      
      map.fitBounds([
        [minLat, minLng],
        [maxLat, maxLng]
      ]);
    }
  }, [nodes, map]);
  
  return null;
};

const NodesMap: React.FC<NodesMapProps> = ({ nodes, height = '400px' }) => {
  const [selectedNode, setSelectedNode] = useState<SensorNode | null>(null);
  
  // Center point based on average of all node locations
  const center = {
    lat: nodes.reduce((sum, node) => sum + node.location.lat, 0) / nodes.length,
    lng: nodes.reduce((sum, node) => sum + node.location.lng, 0) / nodes.length,
  };

  return (
    <div style={{ height }} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <MapContainer 
        center={[center.lat, center.lng]} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {nodes.map(node => (
          <Marker 
            key={node.id} 
            position={[node.location.lat, node.location.lng]}
            icon={createStatusIcon(node.status)}
            eventHandlers={{
              click: () => {
                setSelectedNode(node);
              },
            }}
          >
            <Popup>
  <div className="max-w-xs w-full p-4 rounded-xl bg-white shadow-lg text-gray-800">
    {/* Status bar */}
    <div className={`h-2 rounded-t-xl mb-3 ${
      node.status === 'online' ? 'bg-green-500' :
      node.status === 'warning' ? 'bg-yellow-400' :
      node.status === 'critical' ? 'bg-red-500' : 'bg-gray-400'
    }`}></div>
    {/* Node name and location */}
    <div className="mb-2">
      <div className="font-bold text-lg leading-tight mb-1">{node.name}</div>
      <div className="text-xs text-gray-500 mb-1">{node.location.description}</div>
    </div>
    {/* Status and battery */}
    <div className="flex items-center mb-3 text-sm">
      <span className="inline-flex items-center px-2 py-0.5 rounded bg-gray-100 text-gray-800 mr-2">
        <span className={`w-2 h-2 rounded-full mr-1 ${
          node.status === 'online' ? 'bg-green-500' :
          node.status === 'warning' ? 'bg-yellow-400' :
          node.status === 'critical' ? 'bg-red-500' : 'bg-gray-400'
        }`}></span>
        {node.status.charAt(0).toUpperCase() + node.status.slice(1)}
      </span>
      <span className="inline-flex items-center px-2 py-0.5 rounded bg-gray-100 text-gray-800">
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="16" height="10" rx="2"/><line x1="22" y1="11" x2="22" y2="13"/></svg>
        {node.batteryLevel}%
      </span>
    </div>
    <div className="border-t border-gray-200 my-2"></div>
    {/* Metrics */}
    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
      <div className="flex items-center">
        <svg className="w-4 h-4 mr-1 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7z"/><text x="12" y="16" textAnchor="middle" fontSize="8" fill="currentColor">°C</text></svg>
        <span className="font-semibold">{node.temperature}°C</span>
      </div>
      <div className="flex items-center">
        <svg className="w-4 h-4 mr-1 text-cyan-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 3v1m0 16v1m8.66-13.66l-.71.71M4.05 19.07l-.71.71M21 12h-1M4 12H3m16.66 5.66l-.71-.71M4.05 4.93l-.71-.71"/><circle cx="12" cy="12" r="5"/></svg>
        <span className="font-semibold">{node.humidity}%</span>
      </div>
      <div className="flex items-center">
        <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M2 12h20"/><path d="M12 2v20"/></svg>
        <span className="font-semibold">{node.signalStrength}%</span>
      </div>
      <div className="flex items-center">
        <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        <span className="font-semibold">{node.lastUpdate}</span>
      </div>
    </div>
  </div>
</Popup>
          </Marker>
        ))}
        
        <MapCenterAdjuster nodes={nodes} />
      </MapContainer>
    </div>
  );
};

export default NodesMap;