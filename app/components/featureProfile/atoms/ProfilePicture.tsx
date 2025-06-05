import React from 'react';

interface ProfilePictureProps {
  src: string;
  alt: string;
  size?: string;
}

const ProfilePicture: React.FC<ProfilePictureProps> = ({ src, alt, size = 'w-24 h-24' }) => {
  return (
    <img
      src={src}
      alt={alt}
      className={`rounded-full object-cover ${size}`}
    />
  );
};

export default ProfilePicture; 