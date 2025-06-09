import { BellIcon as BellIconOutline } from '@heroicons/react/24/outline'
import { BellIcon as BellIconSolid } from '@heroicons/react/24/solid'
import {
	Badge,
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownSection,
	DropdownTrigger
} from '@heroui/react'
import { useEffect, useState } from 'react'
import NotificationItem from './NotificationItem'

export interface NotificationType {
	id: number
	type: 'follow' | 'suggestion' | 'like'
	user?: {
		username: string
		avatar: string
	}
	users?: string[]
	postImage?: string
	message: string
	time: string
	read?: boolean
}

const NotificationDropdown = () => {
	const [unreadCount, setUnreadCount] = useState(0)
	const [isOpen, setIsOpen] = useState(false)
	const [notifications, setNotifications] = useState<Record<string, NotificationType[]>>({
		yesterday: [
			{
				id: 1,
				type: 'follow' as const,
				user: {
					username: 'roirin_femlivart2931ec',
					avatar: 'https://i.pravatar.cc/150?img=1'
				},
				message: 'started following you.',
				time: '1d',
				read: false
			}
		],
		thisWeek: [
			{
				id: 2,
				type: 'suggestion' as const,
				postImage: 'https://i.pravatar.cc/150?img=1',
				message: 'Follow victor, daniel and others you know to see their photos and videos.',
				time: '1d',
				read: false
			},
			{
				id: 3,
				type: 'follow' as const,
				user: {
					username: 'roirin_femlivart2931ec',
					avatar: 'https://i.pravatar.cc/150?img=2'
				},
				message: 'started following you.',
				time: '1d',
				read: true
			}
		],
		earlier: [
			{
				id: 4,
				postImage: 'https://i.pravatar.cc/150?img=1',
				type: 'suggestion' as const,
				message: 'Follow victor, daniel and others you know to see their photos and videos.',
				time: '1d',
				read: true
			},
			{
				id: 5,
				type: 'like' as const,
				users: ['Vincent', 'Leo'],
				postImage: 'https://i.pravatar.cc/150?img=3',
				message: 'like your post.',
				time: '1d',
				read: true
			}
		]
	})

	useEffect(() => {
		fetchUnreadCount()
	}, [])

	const fetchUnreadCount = () => {
		// TODO: Replace with actual API call
		const count = Object.values(notifications).reduce((total, section) => {
			return total + section.filter(notification => !notification.read).length
		}, 0)
		setUnreadCount(count)
	}

	const handleNotificationClick = (key: string | number) => {
		// Mark notification as read when clicked
		const notificationId = Number(key)
		markAsRead(notificationId)
	}

	const markAsRead = async (notificationId: number) => {
		// TODO: Replace with actual API call to mark notification as read
		setNotifications(prev => {
			const updated = { ...prev }
			Object.keys(updated).forEach(section => {
				updated[section] = updated[section].map(notification => {
					if (notification.id === notificationId) {
						return { ...notification, read: true }
					}
					return notification
				})
			})
			return updated
		})

		setUnreadCount(prev => Math.max(0, prev - 1))
	}

	const handleBellClick = () => {
		// TODO: Replace with actual API call to mark all as read
		setNotifications(prev => {
			const updated = { ...prev }
			Object.keys(updated).forEach(section => {
				updated[section] = updated[section].map(notification => ({
					...notification,
					read: true
				}))
			})
			return updated
		})
		setUnreadCount(0)
	}

	return (
		<Dropdown onOpenChange={setIsOpen}>
			<DropdownTrigger>
				<Button
					isIconOnly
					aria-label="Notifications"
					variant="bordered"
					radius="full"
					className="border border-foreground-400 relative"
					onClick={handleBellClick}
				>
					{isOpen ? (
						<BellIconSolid className="size-6 text-black dark:text-white" />
					) : (
						<BellIconOutline className="size-6 text-gray-400" />
					)}
					{unreadCount > 0 && (
						<Badge
							color="danger"
							size="sm"
							content={unreadCount}
							className="absolute -top-1 -right-0 min-w-4 min-h-4 flex items-center justify-center"
						>
							<span className="sr-only">Unread notifications</span>
						</Badge>
					)}
				</Button>
			</DropdownTrigger>
			<DropdownMenu
				aria-label="Notifications"
				className="w-[25rem] max-h-[38rem] overflow-y-auto"
				onAction={handleNotificationClick}
			>
				<DropdownSection>
					<DropdownItem key="header" isReadOnly className="opacity-100 cursor-default data-[hover=true]:bg-transparent">
						<div className="px-2 py-2">
							<h1 className="text-2xl font-bold font-roboto">Notifications</h1>
						</div>
					</DropdownItem>
				</DropdownSection>

				<DropdownSection title="Yesterday" className="mb-0">
					{notifications.yesterday.map((notification) => (
						<DropdownItem
							key={notification.id}
							className={`py-3 px-4 data-[hover=true]:bg-neutral-100 dark:data-[hover=true]:bg-neutral-700 ${!notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
								}`}
						>
							<NotificationItem notification={notification} />
						</DropdownItem>
					))}
				</DropdownSection>

				<DropdownSection title="This Week" className="mb-0">
					{notifications.thisWeek.map((notification) => (
						<DropdownItem
							key={notification.id}
							className={`py-3 px-4 data-[hover=true]:bg-neutral-100 dark:data-[hover=true]:bg-neutral-700 ${!notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
								}`}
						>
							<NotificationItem notification={notification} />
						</DropdownItem>
					))}
				</DropdownSection>

				<DropdownSection title="Earlier" className="mb-0">
					{notifications.earlier.map((notification) => (
						<DropdownItem
							key={notification.id}
							className={`py-3 px-4 data-[hover=true]:bg-neutral-100 dark:data-[hover=true]:bg-neutral-700 ${!notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
								}`}
						>
							<NotificationItem notification={notification} />
						</DropdownItem>
					))}
				</DropdownSection>
			</DropdownMenu>
		</Dropdown>
	)
}

export default NotificationDropdown 