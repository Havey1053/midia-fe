import {
  PhotoIcon,
  TagIcon,
  BookmarkIcon
} from '@heroicons/react/24/outline'
import {
  PhotoIcon as PhotoIconSolid,
  TagIcon as TagIconSolid,
  BookmarkIcon as BookmarkIconSolid
} from '@heroicons/react/24/solid'
import ProfileInfo from './ProfileInfo'
import { NavLink, Outlet, useLocation } from 'react-router'
import ProfileGrid from './ProfileGrid'
import PostDetailModal from '../../components/post/PostDetailModal'
import { useState } from 'react'
import type { Post } from '~/lib/types'


const mockProfileData = {
  username: 'username',
  fullName: 'Username',
  accountType: 'Influencer',
  bio: 'Your favourite Influencer clips 🐾 in your language 🌍',
  website: 'https://www.midia.com/',
  postCount: 11,
  followerCount: 41,
  followingCount: 17,
  profileImageUrl: [
    'https://images.unsplash.com/photo-1743448748313-80eb7f9eb2b7?q=80&w=1206&auto=format&fit=crop'
  ],
  posts: [
    {
      user: {
        avatar: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800',
        username: 'user1',
        isVerified: false
      },
      id: 'post-0',
      timestamp: new Date().toISOString(),
      image: [
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800'
      ],
      likes: 27,
      caption: 'Chilling in the park',
      comments: [
        { id: 'c0-1', username: 'alice', content: 'Looks fun!', isLiked: true },
        { id: 'c0-2', username: 'bob', content: 'Wish I was there!', isLiked: false }
      ]
    },
    {
      user: {
        avatar: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=800',
        username: 'user2',
        isVerified: true
      },
      id: 'post-1',
      timestamp: new Date().toISOString(),
      image: [
        'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=800',
        'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=800'
      ],
      likes: 14,
      caption: 'Amazing sunset',
      comments: [
        { id: 'c1-1', username: 'carol', content: 'So beautiful!', isLiked: true }
      ]
    },
    {
      user: {
        avatar: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800',
        username: 'user3',
        isVerified: false
      },
      id: 'post-2',
      timestamp: new Date().toISOString(),
      image: [
        'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800'
      ],
      likes: 8,
      caption: 'Coffee time',
      comments: [
        { id: 'c2-1', username: 'dave', content: 'I need coffee too!', isLiked: false },
        { id: 'c2-2', username: 'eve', content: 'Yummy!', isLiked: true }
      ]
    },
    {
      user: {
        avatar: 'https://images.unsplash.com/photo-1749581434794-d5de133303d9?q=80&w=1170&auto=format&fit=crop',
        username: 'user4',
        isVerified: true
      },
      id: 'post-3',
      timestamp: new Date().toISOString(),
      image: [
        'https://images.unsplash.com/photo-1749581434794-d5de133303d9?q=80&w=1170&auto=format&fit=crop'
      ],
      likes: 32,
      caption: 'Hiking adventure',
      comments: [
        { id: 'c3-1', username: 'frank', content: 'Where is this?', isLiked: false },
        { id: 'c3-2', username: 'grace', content: 'So cool!', isLiked: true }
      ]
    },
    {
      user: {
        avatar: 'https://images.unsplash.com/photo-1742268582641-7dbe0ea10c82?q=80&w=1074&auto=format&fit=crop',
        username: 'user5',
        isVerified: false
      },
      id: 'post-4',
      timestamp: new Date().toISOString(),
      image: [
        'https://images.unsplash.com/photo-1742268582641-7dbe0ea10c82?q=80&w=1074&auto=format&fit=crop'
      ],
      likes: 5,
      caption: 'Delicious food',
      comments: [
        { id: 'c4-1', username: 'heidi', content: 'I want to try this!', isLiked: true }
      ]
    },
    {
      user: {
        avatar: 'https://images.unsplash.com/photo-1743448748313-80eb7f9eb2b7?q=80&w=1206&auto=format&fit=crop',
        username: 'user6',
        isVerified: true
      },
      id: 'post-5',
      timestamp: new Date().toISOString(),
      image: [
        'https://images.unsplash.com/photo-1743448748313-80eb7f9eb2b7?q=80&w=1206&auto=format&fit=crop'
      ],
      likes: 19,
      caption: 'City lights',
      comments: [
        { id: 'c5-1', username: 'ivan', content: 'Nice shot!', isLiked: false },
        { id: 'c5-2', username: 'judy', content: 'Love the vibe!', isLiked: true }
      ]
    }
  ] as Post[]
}

type TabType = 'posts' | 'saved' | 'tagged'

const ProfilePage = () => {
  const {
    username,
    fullName,
    accountType,
    bio,
    website,
    postCount,
    followerCount,
    followingCount,
    profileImageUrl,
    posts
  } = mockProfileData

  const location = useLocation()

  const tabs: {
    type: TabType
    label: string
    icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>
    activeIcon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>
    to: string
  }[] = [
    {
      type: 'posts',
      label: 'POSTS',
      icon: PhotoIcon,
      activeIcon: PhotoIconSolid,
      to: ''
    },
    {
      type: 'saved',
      label: 'SAVED',
      icon: BookmarkIcon,
      activeIcon: BookmarkIconSolid,
      to: 'saved'
    },
    {
      type: 'tagged',
      label: 'TAGGED',
      icon: TagIcon,
      activeIcon: TagIconSolid,
      to: 'tagged'
    }
  ]

  const getActiveTab = (): TabType => {
    const subpath = location.pathname.replace(/\/profile\/?/, '')
    if (!subpath || subpath === '/') return 'posts'

    const firstSegment = subpath.split('/')[0]
    if (firstSegment === 'saved') return 'saved'
    if (firstSegment === 'tagged') return 'tagged'

    return 'posts'
  }

  const activeTab = getActiveTab()

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPostIndex, setSelectedPostIndex] = useState(0);

  const handlePostClick = (post: Post, index: number) => {
    setSelectedPostIndex(index);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      <ProfileInfo
        username={username}
        fullName={fullName}
        accountType={accountType}
        bio={bio}
        website={website}
        postCount={postCount}
        followerCount={followerCount}
        followingCount={followingCount}
        profileImageUrl={Array.isArray(profileImageUrl) ? profileImageUrl[0] : profileImageUrl}
      />

      <div className="mt-8 border-t border-gray-300 dark:border-gray-700">
        <div className="flex justify-center gap-8">
          {tabs.map((tab) => {
            const Icon = activeTab === tab.type ? tab.activeIcon : tab.icon

            return (
              <NavLink
                key={tab.type}
                to={tab.to}
                end={tab.type === 'posts'}
                className={({ isActive }: { isActive: boolean }) =>
                  `flex items-center gap-1.5 px-3 py-2.5 border-t-2 text-xs
                   transition-all duration-200 ease-in-out
                   ${
                     isActive
                       ? 'border-black text-black dark:border-white dark:text-white'
                       : 'border-transparent text-gray-500 hover:text-gray-800 dark:hover:text-gray-100'
                   }`
                }
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{tab.label}</span>
              </NavLink>
            )
          })}
        </div>
      </div>

      <div className="mt-4">
        {activeTab === 'posts' ? (
          <ProfileGrid posts={posts} onPostClick={handlePostClick} />
        ) : (
          <Outlet />
        )}
      </div>

      {isModalOpen && posts[selectedPostIndex] && (
        <PostDetailModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          post={posts[selectedPostIndex]}
          posts={posts}
          selectedIndex={selectedPostIndex}
          setSelectedIndex={setSelectedPostIndex}
        />
      )}
    </div>
  )
}

export default ProfilePage