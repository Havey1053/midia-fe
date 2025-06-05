import {
  BookmarkIcon,
  ChatBubbleLeftIcon,
  EllipsisHorizontalIcon,
  FaceSmileIcon,
  HeartIcon,
  PaperAirplaneIcon
} from '@heroicons/react/24/outline'
import { Input } from '@heroui/react'
import React from 'react'

import Comment from './Comment'
import PostImageCarousel from './PostImageCarousel'
import UserInfo from '../profile/UserInfo'
import PostEngagement from './PostEngagement'

interface PostCardProps {
  user: {
    avatar: string
    username: string
    isVerified: boolean
  }
  timestamp: string
  image: string | string[]
  likes: number
  caption: string
  comments: Array<{
    id?: string
    username: string
    content: string
    mentions?: string[]
  }>
  totalComments: number
  likedBy?: {
    username: string
    avatar: string
  }
}

const PostCard: React.FC<PostCardProps> = ({
  user,
  timestamp,
  image,
  likes,
  caption,
  comments,
  totalComments,
  likedBy
}) => {
  const images = Array.isArray(image) ? image : [image]

  const defaultLikedBy = likedBy || {
    username: 'craig_love',
    avatar:
      'https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/6c4dba08-ac78-4fa8-bcca-2edc094ac102'
  }

  const handleUserClick = (username: string) => {
    console.log('Navigate to user profile:', username)
  }

  return (
    <div className="flex flex-col bg-white rounded-lg max-w-[470px]">
      <div className="flex items-center justify-between p-2 bg-white rounded-t-lg border border-[#efefef] border-b-0">
        <div className="flex items-center px-1 py-2">
          <UserInfo
            avatar={user.avatar}
            username={user.username}
            isVerified={user.isVerified}
            timestamp={timestamp}
            onClick={() => handleUserClick(user.username)}
          />
        </div>
        <button type="button" className="p-2">
          <EllipsisHorizontalIcon className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      <PostImageCarousel
        images={images}
        alt="Post content"
        className="border-t-0 border-b-0"
      />

      <div className="p-3 border border-[#efefef] border-t-0 rounded-b-lg">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button type="button" className="hover:text-gray-800">
              <HeartIcon className="w-6 h-6 text-gray-600 stroke-2" />
            </button>
            <button type="button" className="hover:text-gray-800">
              <ChatBubbleLeftIcon className="w-6 h-6 text-gray-600 stroke-2" />
            </button>
            <button type="button" className="hover:text-gray-800">
              <PaperAirplaneIcon className="w-6 h-6 text-gray-600 rotate-45 stroke-2" />
            </button>
          </div>
          <button type="button" className="hover:text-gray-800">
            <BookmarkIcon className="w-6 h-6 text-gray-600 stroke-2" />
          </button>
        </div>

        <div className="mb-3">
          <PostEngagement
            likes={{
              count: likes - 1,
              likedBy: defaultLikedBy.username,
              avatar: defaultLikedBy.avatar
            }}
            caption={{
              username: user.username,
              text: caption
            }}
            className="!w-full max-w-none"
          />
        </div>

        <div className="mb-2">
          <button type="button" className="text-sm text-[#8e8e8e]">
            View all {totalComments} comments
          </button>
        </div>

        <div className="flex flex-col gap-2 mb-3">
          {comments.map((comment) => (
            <Comment
              key={`${comment.id || `${comment.username}-${comment.content}`}`}
              username={comment.username}
              content={comment.content}
              mentions={comment.mentions}
              onUserClick={handleUserClick}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-1">
            <Input
              placeholder="Add a comment…"
              variant="flat"
              size="sm"
              classNames={{
                base: 'flex-1',
                mainWrapper: 'h-full',
                input:
                  'text-sm bg-transparent border-0 outline-0 ring-0 focus:ring-0 text-[#262626]',
                inputWrapper:
                  'bg-transparent shadow-none border-0 after:bg-transparent data-[hover=true]:bg-transparent group-data-[focus=true]:bg-transparent px-0'
              }}
            />
          </div>
          <button type="button" className="p-1">
            <FaceSmileIcon className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default PostCard
