
import React from 'react';
import { ActiveTab } from '../types';
import ImageIcon from './icons/ImageIcon';
import VideoIcon from './icons/VideoIcon';

interface TabsProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  const commonTabStyles = 'flex-1 py-3 px-4 text-center font-semibold text-sm sm:text-base transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 flex items-center justify-center gap-2';
  const activeTabStyles = 'bg-indigo-600 text-white shadow-lg';
  const inactiveTabStyles = 'bg-gray-700 text-gray-300 hover:bg-gray-600';

  return (
    <div className="flex rounded-t-lg overflow-hidden border-b-4 border-indigo-600">
      <button
        onClick={() => setActiveTab(ActiveTab.Image)}
        className={`${commonTabStyles} rounded-tl-lg ${activeTab === ActiveTab.Image ? activeTabStyles : inactiveTabStyles}`}
      >
        <ImageIcon className="w-5 h-5" />
        Image
      </button>
      <button
        onClick={() => setActiveTab(ActiveTab.Video)}
        className={`${commonTabStyles} rounded-tr-lg ${activeTab === ActiveTab.Video ? activeTabStyles : inactiveTabStyles}`}
      >
        <VideoIcon className="w-5 h-5" />
        Video
      </button>
    </div>
  );
};

export default Tabs;
