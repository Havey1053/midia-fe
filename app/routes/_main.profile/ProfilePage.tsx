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
import ProfilePostsCommentModal from './ProfilePostsCommentModal'
import { useState } from 'react'

const mockProfileData = {
  username: 'username',
  fullName: 'Username',
  accountType: 'Influencer',
  bio: 'Your favourite Influencer clips 🐾 in your language 🌍',
  website: 'https://www.midia.com/',
  postCount: 11,
  followerCount: 41,
  followingCount: 17,
  profileImageUrl:
    'https://th.bing.com/th/id/R.9c3e6cc4a9276a361b077eb6dc8a4058?rik=FkYcnGOhoJASJg&riu=http%3a%2f%2fimages5.fanpop.com%2fimage%2fphotos%2f31000000%2fflower-medouri-31027642-1920-1200.jpg&ehk=CprJGO5mRr5iwlARlyZH8pBcqXuqmyxrr9cUBKPd1F0%3d&risl=&pid=ImgRaw&r=0',
  posts: Array.from({ length: 18 }).map((_, index) => ({
    id: `post-${index}`,
    imageUrl:
      'https://th.bing.com/th/id/OIP.8rT1-sF2Jz5lsDSaGr12VQHaFI?r=0&rs=1&pid=ImgDetMain',
    altText: `Post ${index + 1}`
  }))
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
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [selectedPostIndex, setSelectedPostIndex] = useState(0);

  const handlePostClick = (postData: any, index: number) => {
    setSelectedPost(postData);
    setSelectedPostIndex(index);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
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
        profileImageUrl={profileImageUrl}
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
        {activeTab === 'posts' ? <ProfileGrid posts={posts} /> : <Outlet />}
      </div>

      {isModalOpen && selectedPost && (
        <ProfilePostsCommentModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          post={selectedPost}
          posts={posts}
          selectedIndex={selectedPostIndex}
          setSelectedIndex={setSelectedPostIndex}
        />
      )}
    </div>
  )
}

export default ProfilePage
