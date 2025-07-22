import { useState } from 'react'
import type { LoaderFunction } from 'react-router'
import { requireAuth } from '~/.server/auth'
import PostCard from '~/components/post/PostCard'
import PostDetailModal from '~/components/post/PostDetailModal'
import UserListItem from '~/components/suggestion/UserListItem'
import { useAuth } from '~/contexts/AuthContext'
import type { Post } from '~/lib/graphql-types'
import InitialSuggestUsers from './InitialSugestUsers'

export const loader: LoaderFunction = async ({ request }) => {
  await requireAuth(request)
}

const NewsFeedPage = () => {
  const { user } = useAuth()
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  if (user?.stats?.totalFollowings === 0) {
    return (
      <div className="max-w-xl mx-auto">
        <InitialSuggestUsers />
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto">
      {/* {posts.map((post, index) => (
        <PostCard
          key={post.id}
          post={post}
          onOpenComments={() => setSelectedIndex(index)}
        />
      ))}
      {selectedIndex !== null && (
        <PostDetailModal
          isOpen={selectedIndex !== null}
          onClose={() => setSelectedIndex(null)}
          post={posts[selectedIndex]}
          posts={posts}
          selectedIndex={selectedIndex || 0}
          setSelectedIndex={setSelectedIndex}
        />
      )} */}
    </div>
  )
}

export default NewsFeedPage
