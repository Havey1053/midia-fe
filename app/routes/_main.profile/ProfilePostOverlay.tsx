import React from 'react';
import { HeartIcon, ChatBubbleBottomCenterIcon } from '@heroicons/react/24/solid';

interface ProfilePostOverlayProps {
  likeCount: number;
  commentCount: number;
}

const ProfilePostOverlay: React.FC<ProfilePostOverlayProps> = ({
  likeCount,
  commentCount,
}) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      {/* Black filter background */}
      <div className="absolute inset-0 bg-black opacity-75"></div>
      {/* Like/Comment content */}
      <div className="relative z-10 flex items-center text-white text-lg font-semibold space-x-4">
        <div className="flex items-center">
          <HeartIcon className="h-6 w-6 mr-1" />
          <span>{likeCount}</span>
        </div>
        <div className="flex items-center">
          <ChatBubbleBottomCenterIcon className="h-6 w-6 mr-1" />
          <span>{commentCount}</span>
        </div>
      </div>
    </div>
  );
};

export default ProfilePostOverlay; 