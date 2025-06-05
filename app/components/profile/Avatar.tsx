import { Image } from "@heroui/react"

interface AvatarProps {
	avatar: string
	username: string
	subtitle: string
	isFollowing?: boolean
	onActionClick?: () => void
	className?: string
}

const Avatar = ({
	avatar,
	username,
	subtitle,

}: AvatarProps) => {

	return (
			<div className="flex items-center gap-3">
				<div className="overflow-hidden flex-shrink-0">
					<Image
						src={avatar}
						alt={username}
					/>
				</div>

				<div className="flex flex-col gap-0.5">
					<span className="text-[15px] font-medium leading-[17px]">
						{username}
					</span>
					<span className="text-sm font-normal  opacity-60">
						{subtitle}
					</span>
				</div>
			</div>

	)
}

export default Avatar
