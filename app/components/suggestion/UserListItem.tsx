import React from 'react'
import { Button } from '@heroui/react'
import Avatar from '../profile/Avatar'

interface UserListItemProps {
  avatar: string
  username: string
  subtitle: string
  isFollowing?: boolean
  onActionClick?: () => void
  className?: string
}

const UserListItem: React.FC<UserListItemProps> = ({
  avatar,
  username,
  subtitle,
  isFollowing = false,
  onActionClick,
  className = ''
}) => {
  return (
    <div
      className={`flex items-center justify-between w-full h-[38px] ${className}`}
    >
      {/* User Info Section */}
      <Avatar avatar={avatar} username={username} subtitle={subtitle} />

      <Button
        onClick={onActionClick}
        variant="bordered"
        size="sm"
        className={`px-5 py-2 rounded-lg border  bg-transparent text-[12px] font-semibold leading-[13px] min-w-0 h-[29px] ${
          isFollowing ? 'text-[#616161]' : ''
        }`}
      >
        {isFollowing ? 'Following' : 'Follow'}
      </Button>
    </div>
  )
}

export default UserListItem
