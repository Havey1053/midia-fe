import React from 'react'
import { Button } from '@heroui/react'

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
			<div className="flex items-center gap-3">
				<div className="w-[38px] h-[38px] rounded-full overflow-hidden flex-shrink-0">
					<img
						src={avatar}
						alt={username}
						className="w-full h-full object-cover"
					/>
				</div>

				<div className="flex flex-col gap-0.5">
					<span className="text-[15px] font-medium text-black leading-[17px]">
						{username}
					</span>
					<span className="text-[12px] font-normal text-black leading-[13px] opacity-60">
						{subtitle}
					</span>
				</div>
			</div>

			<Button
				onClick={onActionClick}
				variant="bordered"
				size="sm"
				className={`px-5 py-2 rounded-lg border border-[#323232] bg-transparent text-[12px] font-semibold leading-[13px] min-w-0 h-[29px] ${
					isFollowing ? 'text-[#616161]' : 'text-black'
				}`}
			>
				{isFollowing ? 'Following' : 'Follow'}
			</Button>
		</div>
	)
}

export default UserListItem
