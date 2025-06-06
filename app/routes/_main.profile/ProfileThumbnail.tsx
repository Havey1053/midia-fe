import React, { useState } from 'react';
import ProfilePostOverlay from './ProfilePostOverlay';

interface ProfilePostItemProps {
  src: string;
  alt: string;
  likeCount: number;
  commentCount: number;
  onPostClick: () => void;
}

const ProfilePostItem = ({
  src,
  alt,
  likeCount,
  commentCount,
  onPostClick,
}: ProfilePostItemProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative w-full h-0 pb-[133.33%] overflow-hidden group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onPostClick}
    >
      <img
        src={src}
        alt={alt}
        className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-300"
      />
      {isHovered && (
        <ProfilePostOverlay likeCount={likeCount} commentCount={commentCount} />
      )}
    </div>
  );
};

export default ProfilePostItem;
