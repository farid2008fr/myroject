
import React from 'react';
import VideoIcon from './icons/VideoIcon';

const VideoProcessor: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center text-gray-400 h-80 bg-gray-800/50 rounded-lg p-8">
      <VideoIcon className="w-16 h-16 text-indigo-500 mb-4" />
      <h2 className="text-2xl font-bold text-gray-200">Coming Soon!</h2>
      <p className="mt-2 max-w-md">
        We're engineering a state-of-the-art solution for video background removal. This feature is currently under development and will be available in a future update.
      </p>
    </div>
  );
};

export default VideoProcessor;
