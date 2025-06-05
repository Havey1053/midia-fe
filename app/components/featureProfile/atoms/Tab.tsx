import React from 'react';
import { PhotoIcon, FilmIcon, TagIcon } from '@heroicons/react/24/outline';
import { PhotoIcon as PhotoIconSolid, FilmIcon as FilmIconSolid, TagIcon as TagIconSolid } from '@heroicons/react/24/solid';

export type TabType = 'posts' | 'reels' | 'tagged';

interface TabProps {
  type: TabType;
  isActive: boolean;
  onClick: () => void;
  count?: number;
}

const Tab: React.FC<TabProps> = ({ type, isActive, onClick, count }) => {
  const getIcon = () => {
    const iconClass = "w-6 h-6";
    switch (type) {
      case 'posts':
        return isActive ? <PhotoIconSolid className={iconClass} /> : <PhotoIcon className={iconClass} />;
      case 'reels':
        return isActive ? <FilmIconSolid className={iconClass} /> : <FilmIcon className={iconClass} />;
      case 'tagged':
        return isActive ? <TagIconSolid className={iconClass} /> : <TagIcon className={iconClass} />;
    }
  };

  const getLabel = () => {
    switch (type) {
      case 'posts':
        return 'BÀI VIẾT';
      case 'reels':
        return 'REELS';
      case 'tagged':
        return 'ĐÃ GẮN THẺ';
    }
  };

  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-3 border-t-2
        transition-all duration-200 ease-in-out
        ${isActive 
          ? 'border-black text-black' 
          : 'border-transparent text-gray-500 hover:text-gray-800'
        }
      `}
      type="button"
    >
      {getIcon()}
      <span className="text-sm font-semibold">{getLabel()}</span>
      {count !== undefined && (
        <span className="text-sm font-semibold text-gray-500">{count}</span>
      )}
    </button>
  );
};

export default Tab; 