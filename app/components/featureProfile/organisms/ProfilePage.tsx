import React, { useState } from 'react';
import { PhotoIcon, FilmIcon, TagIcon, BookmarkIcon } from '@heroicons/react/24/outline';
import { PhotoIcon as PhotoIconSolid, FilmIcon as FilmIconSolid, TagIcon as TagIconSolid, BookmarkIcon as BookmarkIconSolid } from '@heroicons/react/24/solid';
import TopProfileInfo from '../molecules/TopProfileInfo';
import PostGrid from '../molecules/PostGrid';

// Giả định dữ liệu cho trang hồ sơ
const mockProfileData = {
  username: 'diddy',
  fullName: 'Diddy', 
  accountType: 'Influencer',
  bio: 'Your favourite Influencer clips \ud83d\udc3e in your language \ud83c\udf0d',
  website: 'https://www.instagram.com/diddy/',
  postCount: 11,
  followerCount: 41,
  followingCount: 17,
  profileImageUrl: 'https://th.bing.com/th/id/OIP.SkG-XTbIinPH_GO-l4vYEQHaLI?r=0&rs=1&pid=ImgDetMain',
  posts: Array.from({ length: 18 }).map((_, index) => ({
    id: `post-${index}`,
    imageUrl: `https://th.bing.com/th/id/OIP.8rT1-sF2Jz5lsDSaGr12VQHaFI?r=0&rs=1&pid=ImgDetMain`,
    altText: `Post ${index + 1}`,
  }))
};

type TabType = 'posts' | 'saved' | 'reels' | 'tagged';

const ProfilePage: React.FC = () => {
  const { username, fullName, accountType, bio, website, postCount, followerCount, followingCount, profileImageUrl, posts } = mockProfileData;
  const [activeTab, setActiveTab] = useState<TabType>('posts');

  const tabs = [
    {
      type: 'posts' as TabType,
      label: 'POSTS',
      icon: PhotoIcon,
      activeIcon: PhotoIconSolid
    },
    {
      type: 'saved' as TabType,
      label: 'SAVED',
      icon: BookmarkIcon,
      activeIcon: BookmarkIconSolid
    },
    {
      type: 'reels' as TabType,
      label: 'REELS',
      icon: FilmIcon,
      activeIcon: FilmIconSolid
    },
    {
      type: 'tagged' as TabType,
      label: 'TAGGED',
      icon: TagIcon,
      activeIcon: TagIconSolid
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'posts':
        return <PostGrid posts={posts} />;
      case 'saved':
        return (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <BookmarkIcon className="w-16 h-16 mb-4" />
            <p className="text-xl font-semibold">No Saved Posts Yet</p>
          </div>
        );
      case 'reels':
        return (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <FilmIcon className="w-16 h-16 mb-4" />
            <p className="text-xl font-semibold">No Reels Yet</p>
          </div>
        );
      case 'tagged':
        return (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <TagIcon className="w-16 h-16 mb-4" />
            <p className="text-xl font-semibold">No Tagged Posts Yet</p>
          </div>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Top Profile Info */}
      <TopProfileInfo
        username={username}
        fullName={fullName}
        accountType={accountType}
        bio={bio}
        website={website}
        postCount={postCount}
        followerCount={followerCount}
        followingCount={followingCount}
        profileImageUrl={profileImageUrl}
      />

      {/* Tabs Navigation */}
      <div className="mt-8 border-t border-gray-300">
        <div className="flex justify-center gap-16">
          {tabs.map((tab) => {
            const Icon = activeTab === tab.type ? tab.activeIcon : tab.icon;
            return (
              <button
                key={tab.type}
                onClick={() => setActiveTab(tab.type)}
                className={`
                  flex items-center gap-2 px-4 py-3 border-t-2
                  transition-all duration-200 ease-in-out
                  ${activeTab === tab.type 
                    ? 'border-black text-black' 
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                  }
                `}
                type="button"
              >
                <Icon className="w-6 h-6" />
                <span className="text-sm font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      <div className="mt-4">
        {renderContent()}
      </div>
    </div>
  );
};

export default ProfilePage; 