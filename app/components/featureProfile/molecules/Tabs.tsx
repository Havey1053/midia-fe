import React from 'react';
import Tab from '../atoms/Tab';
import type { TabType } from '../atoms/Tab';

interface TabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, onTabChange}) => {
  return (
    <div className="flex justify-center border-t border-gray-200">
      <div className="flex items-center">
        <Tab
          type="posts"
          isActive={activeTab === 'posts'}
          onClick={() => onTabChange('posts')}
        />
        <Tab
          type="reels"
          isActive={activeTab === 'reels'}
          onClick={() => onTabChange('reels')}
        />
        <Tab
          type="tagged"
          isActive={activeTab === 'tagged'}
          onClick={() => onTabChange('tagged')}
        />
      </div>
    </div>
  );
};

export default Tabs; 