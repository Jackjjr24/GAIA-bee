import React from 'react';
import { Camera } from 'lucide-react';

interface VideoStreamProps {
  nodeId: string;
  streamUrl?: string;
}

const VideoStream: React.FC<VideoStreamProps> = ({ nodeId, streamUrl }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-medium">Live Stream - Node {nodeId}</h3>
      </div>
      
      {streamUrl ? (
        <div className="aspect-video bg-gray-900">
          <video
            className="w-full h-full object-contain"
            autoPlay
            playsInline
            muted
            controls
            src={streamUrl}
          />
        </div>
      ) : (
        <div className="aspect-video bg-gray-100 dark:bg-gray-750 flex items-center justify-center">
          <div className="text-center text-gray-500 dark:text-gray-400">
            <Camera className="w-12 h-12 mx-auto mb-2" />
            <p>No stream available</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoStream;