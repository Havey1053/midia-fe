import { Avatar, Button } from '@heroui/react'
import { type NotificationType } from './NotificationDropdown'

interface NotificationItemProps {
	notification: NotificationType
}

const FollowNotification = ({ notification }: NotificationItemProps) => {
	return (
		<>
			<Avatar
				src={notification.user?.avatar}
				className="size-11 flex-shrink-0"
				radius="full"
			/>
			<div className="flex-grow min-w-0">
				<span className="font-semibold text-sm">
					{notification.user?.username}
				</span>{' '}
				<span className="text-sm">{notification.message}</span>{' '}
				<span className="text-sm text-neutral-500">{notification.time}</span>
			</div>
			<Button
				size="sm"
				radius="sm"
				className="bg-primary text-white font-semibold px-5 flex-shrink-0"
				onPress={() => {
					console.log('Follow button clicked')
				}}
			>
				Follow
			</Button>
		</>
	)
}

const SuggestionNotification = ({ notification }: NotificationItemProps) => {
	return (
		<>
			<Avatar
				src={notification.postImage}
				className="size-11 flex-shrink-0"
				radius="full"
			/>
			<div className="flex-grow text-sm">
				{notification.message}{' '}
				<span className="text-neutral-500">{notification.time}</span>
			</div>
		</>
	)
}

const LikeNotification = ({ notification }: NotificationItemProps) => {
	return (
		<>
			<div className="relative size-11 flex-shrink-0">
				<Avatar
					src={notification.postImage}
					className="size-8 absolute top-0 left-0"
					radius="full"
				/>
				<Avatar
					src={notification.users?.[0] ? `https://i.pravatar.cc/150?u=${notification.users[0]}` : ''}
					className="size-9 absolute bottom-0 right-0 border-2 border-white"
					radius="full"
				/>
			</div>
			<div className="flex-grow text-sm min-w-0">
				<span className="font-semibold">
					{notification.users?.join(', ')}
				</span>{' '}
				{notification.message}{' '}
				<span className="text-neutral-500">{notification.time}</span>
			</div>
			<div className="relative size-11 flex-shrink-0">
				<Avatar
					src={notification.postImage}
					className="size-11 rounded-lg"
					radius="sm"
				/>
			</div>
		</>
	)
}

const NotificationItem = ({ notification }: NotificationItemProps) => {
	const renderNotificationContent = () => {
		switch (notification.type) {
			case 'follow':
				return <FollowNotification notification={notification} />
			case 'suggestion':
				return <SuggestionNotification notification={notification} />
			case 'like':
				return <LikeNotification notification={notification} />
			default:
				return null
		}
	}

	return (
		<div className="flex items-center gap-3 w-full">
			{renderNotificationContent()}
		</div>
	)
}

export default NotificationItem 