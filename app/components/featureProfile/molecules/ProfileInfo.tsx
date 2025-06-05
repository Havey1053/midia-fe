import React from 'react';

interface ProfileInfoProps {
  fullName: string;
  accountType?: string;
  bio?: string;
  website?: string;
}

const ProfileInfo: React.FC<ProfileInfoProps> = ({ fullName, accountType, bio, website }) => {
  return (
    <div className="flex flex-col items-center md:items-start">
      <p className="font-semibold text-sm">{fullName}</p>
      {accountType && <p className="text-xs text-gray-500">{accountType}</p>}
      {bio && <p className="whitespace-pre-line text-sm mt-2">{bio}</p>}
      {website && <a href={`http://${website}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm mt-1">{website}</a>}
    </div>
  );
};

export default ProfileInfo; 