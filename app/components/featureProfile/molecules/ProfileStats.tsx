import React from 'react';
import Stat from '../atoms/Stat';

interface ProfileStatsProps {
  postCount: number;
  followerCount: number | string;
  followingCount: number;
}

const ProfileStats: React.FC<ProfileStatsProps> = ({ postCount, followerCount, followingCount }) => {
  return (
    <div className="flex gap-6 md:gap-8 text-sm md:text-base">
      <Stat count={postCount} label="posts" />
      <Stat count={followerCount} label="followers" />
      <Stat count={followingCount} label="following" />
    </div>
  );
};

export default ProfileStats; 