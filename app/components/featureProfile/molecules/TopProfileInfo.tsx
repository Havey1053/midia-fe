import React from 'react';
import ProfilePicture from '../atoms/ProfilePicture';
import ProfileHeader from './ProfileHeader'; // Username, buttons, settings icon
import ProfileStats from './ProfileStats'; // Post, followers, following stats
import ProfileInfo from './ProfileInfo'; // Full name, account type, bio, website link

interface TopProfileInfoProps {
  username: string;
  fullName: string;
  accountType?: string;
  bio?: string;
  website?: string;
  postCount: number;
  followerCount: number | string;
  followingCount: number;
  profileImageUrl: string;
}

const TopProfileInfo: React.FC<TopProfileInfoProps> = ({
  username,
  fullName,
  accountType,
  bio,
  website,
  postCount,
  followerCount,
  followingCount,
  profileImageUrl,
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-start md:gap-20 gap-10 mb-10">
      {/* Profile Picture (Left Column) */}
      <div className="flex-shrink-0 w-28 h-28 md:w-40 md:h-40 flex items-center justify-center rounded-full overflow-hidden">
          <ProfilePicture src={profileImageUrl} alt={`${username}'s profile`} size="w-full h-full object-cover" />
      </div>
     
      {/* Profile Info and Stats (Right Column) */}
      {/* Sử dụng flex-col để các phần thông tin nằm dọc */}     
      <div className="flex flex-col flex-grow items-center md:items-start gap-4">
          {/* Username, Buttons, Settings Icon */}         
          <ProfileHeader username={username} />

          {/* Stats */}         
          <ProfileStats postCount={postCount} followerCount={followerCount} followingCount={followingCount} />

          {/* Full Name, Account Type, Bio, Website Link */}         
          <ProfileInfo fullName={fullName} accountType={accountType} bio={bio} website={website} />
      </div>
    </div>
  );
};

export default TopProfileInfo; 