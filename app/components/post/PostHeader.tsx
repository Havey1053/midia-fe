import React from 'react'
import {
  EllipsisHorizontalIcon,
  CheckBadgeIcon
} from '@heroicons/react/24/solid'

interface PostHeaderProps {
  user: {
    avatar: string
    username: string
    isVerified: boolean
  }
  timestamp: string
  onMoreOptions?: () => void
}

const PostHeader: React.FC<PostHeaderProps> = ({
  user,
  timestamp,
  onMoreOptions
}) => {
  return (
    <div className="flex items-center justify-center w-full max-w-[470px] h-14 bg-white rounded-lg">
      <div className="flex items-center justify-between w-full px-1 py-2">
        <div className="flex items-center flex-1 min-w-0">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="relative w-8 h-8 rounded-full bg-[#fafafa] border border-[#dbdbdb] overflow-hidden">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-1 flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold text-[#262626] truncate">
                  {user.username}
                </span>
                {user.isVerified && (
                  <CheckBadgeIcon className="w-3.5 h-3.5 text-[#0095F6]" />
                )}
              </div>
              <span className="text-sm text-[#8e8e8e] flex-shrink-0">
                • {timestamp}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onMoreOptions}
          className="flex items-center justify-center w-6 h-6 flex-shrink-0 ml-5 hover:opacity-70 transition-opacity"
        >
          <EllipsisHorizontalIcon className="w-6 h-6 text-[#262626]" />
        </button>
      </div>
    </div>
  )
}

export default PostHeader
