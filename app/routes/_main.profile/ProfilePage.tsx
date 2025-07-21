import { BookmarkIcon, PhotoIcon, TagIcon } from '@heroicons/react/24/outline'
import {
  BookmarkIcon as BookmarkIconSolid,
  PhotoIcon as PhotoIconSolid,
  TagIcon as TagIconSolid
} from '@heroicons/react/24/solid'
import { useState, useEffect, useRef } from 'react'
import { useAuth } from '~/contexts/AuthContext'
import { usePostsByAuthorId } from '~/hooks/usePost'
import { NavLink, useLocation } from 'react-router'
import type { Post } from '~/lib/graphql-types'
import PostDetailModal from '../../components/post/PostDetailModal'
import ProfileGrid from './ProfileGrid'
import Loading from '~/components/ui/Loading'

type TabType = 'posts' | 'saved' | 'tagged'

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

const ProfilePage = () => {
  const { user } = useAuth()
  const userId = user?.id || ''
  const [posts, setPosts] = useState<Post[]>([])
  const [cursor, setCursor] = useState<string | undefined>(undefined)
  const [hasNextPage, setHasNextPage] = useState(true)
  const [loading, setLoading] = useState(false)
  const isFirstLoad = useRef(true)

  // Lấy posts với phân trang
  const { posts: fetchedPosts, isLoading, error, refetch } = usePostsByAuthorId(userId, 12, cursor)

  // Fetch lần đầu hoặc khi userId đổi
  useEffect(() => {
    if (!userId) return
    setPosts([])
    setCursor(undefined)
    setHasNextPage(true)
    isFirstLoad.current = true
  }, [userId])

  // Khi fetch xong thì gộp posts
  useEffect(() => {
    if (!userId) return
    if (isFirstLoad.current && fetchedPosts.length > 0) {
      setPosts(fetchedPosts)
      isFirstLoad.current = false
    } else if (!isFirstLoad.current && fetchedPosts.length > 0) {
      setPosts(prev => [...prev, ...fetchedPosts.filter(p => !prev.some(pp => pp.id === p.id))])
    }
  }, [fetchedPosts, userId])

  // Lấy pageInfo từ Apollo cache (hoặc có thể sửa usePostsByAuthorId trả về pageInfo)
  // Ở đây ta sẽ lấy từ window.__APOLLO_CLIENT__ nếu cần, hoặc đơn giản hơn là sửa usePostsByAuthorId trả về pageInfo
  // Nhưng để đơn giản, ta sẽ fetch tiếp khi fetchedPosts.length === 12, hết thì setHasNextPage(false)
  useEffect(() => {
    if (fetchedPosts.length < 12) setHasNextPage(false)
    else setHasNextPage(true)
  }, [fetchedPosts])

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 300 &&
        !loading &&
        hasNextPage
      ) {
        setLoading(true)
        // Lấy cursor cuối cùng
        const last = fetchedPosts[fetchedPosts.length - 1]
        // Giả sử usePostsByAuthorId trả về cursor, nếu không thì cần sửa lại hook
        // Ở đây ta sẽ dùng refetch để lấy pageInfo
        refetch({ userId, first: 12, after: cursor }).then((res: any) => {
          const edges = res.data?.postsByUser?.edges || []
          const newPosts = edges.map((edge: any) => edge.node)
          setPosts(prev => [...prev, ...newPosts.filter((p: Post) => !prev.some(pp => pp.id === p.id))])
          setCursor(res.data?.postsByUser?.pageInfo?.endCursor)
          setHasNextPage(res.data?.postsByUser?.pageInfo?.hasNextPage)
          setLoading(false)
        })
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [loading, hasNextPage, cursor, userId, fetchedPosts, refetch])

  const location = useLocation()

  const getActiveTab = (): TabType => {
    const subpath = location.pathname.replace(/\/profile\/?/, '')
    if (!subpath || subpath === '/') return 'posts'
    const firstSegment = subpath.split('/')[0]
    if (firstSegment === 'saved') return 'saved'
    if (firstSegment === 'tagged') return 'tagged'
    return 'posts'
  }

  const activeTab = getActiveTab()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPostIndex, setSelectedPostIndex] = useState(0)

  const handlePostClick = (post: Post, index: number) => {
    setSelectedPostIndex(index)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const validSelectedIndex =
    selectedPostIndex >= 0 && selectedPostIndex < posts.length

  return (
    <div className="max-w-4xl mx-auto px-4">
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
        {isLoading && posts.length === 0 ? (
          <div className="flex justify-center py-12"><Loading /></div>
        ) : activeTab === 'posts' ? (
          <ProfileGrid
            posts={posts}
            onPostClick={handlePostClick}
            message="No posts yet"
          />
        ) : activeTab === 'saved' ? (
          <ProfileGrid
            posts={[]}
            onPostClick={handlePostClick}
            message="No saved posts"
          />
        ) : (
          <ProfileGrid
            posts={[]}
            onPostClick={handlePostClick}
            message="No tagged yet"
          />
        )}
        {loading && posts.length > 0 && <div className="text-center py-4"><Loading /></div>}
        {/* Không hiển thị đã hết bài viết */}
      </div>

      {isModalOpen && validSelectedIndex && (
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
