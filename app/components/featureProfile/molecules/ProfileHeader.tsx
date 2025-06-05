import { useState } from 'react'
import { Cog6ToothIcon } from '@heroicons/react/24/outline'; // Ví dụ Heroicons
import { Button } from '@heroui/react';

interface ProfileHeaderProps {
  username: string;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  username,
}) => {
  return (
    <div className="flex items-center gap-4">
      <h2 className="text-xl md:text-2xl font-light">{username}</h2>
      {/* Placeholder for Edit Profile Button */}
      <button className="bg-gray-200 hover:bg-gray-300 text-black text-sm px-4 py-1 rounded font-semibold transition-colors duration-200" type="button">Edit profile</button>
      {/* Placeholder for Ad tools Button */}
      <button className="bg-gray-200 hover:bg-gray-300 text-black text-sm px-4 py-1 rounded font-semibold transition-colors duration-200" type="button">Ad tools</button>
      {/* Settings Icon */}
      <Cog6ToothIcon className="w-6 h-6 text-gray-700 cursor-pointer" />
    </div>
  );
};

export default ProfileHeader; 