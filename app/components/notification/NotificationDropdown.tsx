import {
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownSection,
	DropdownTrigger
} from '@heroui/react'
import { BellIcon } from '@heroicons/react/24/outline'
import { type NotificationType } from './types'
import NotificationItem from './NotificationItem'

const NotificationDropdown = () => {
	const notifications: Record<string, NotificationType[]> = {
		yesterday: [
			{
				id: 1,
				type: 'follow' as const,
				user: {
					username: 'roirin_femlivart2931ec',
					avatar: 'https://i.pravatar.cc/150?img=1'
				},
				message: 'started following you.',
				time: '1d'
			}
		],
		thisWeek: [
			{
				id: 2,
				type: 'suggestion' as const,
				postImage: 'https://i.pravatar.cc/150?img=1',
				message: 'Follow victor, daniel and others you know to see their photos and videos.',
				time: '1d'
			},
			{
				id: 3,
				type: 'follow' as const,
				user: {
					username: 'roirin_femlivart2931ec',
					avatar: 'https://i.pravatar.cc/150?img=2'
				},
				message: 'started following you.',
				time: '1d'
			}
		],
		earlier: [
			{
				id: 4,
				postImage: 'https://i.pravatar.cc/150?img=1',
				type: 'suggestion' as const,
				message: 'Follow victor, daniel and others you know to see their photos and videos.',
				time: '1d'
			},
			{
				id: 5,
				type: 'like' as const,
				users: ['Vincent', 'Leo'],
				postImage: 'https://i.pravatar.cc/150?img=3',
				message: 'like your post.',
				time: '1d'
			}
		]
	}

	const handleNotificationClick = (key: string | number) => {
		console.log('Notification clicked:', key)
	}

	return (
		<Dropdown>
			<DropdownTrigger>
				<Button
					isIconOnly
					aria-label="Notifications"
					variant="bordered"
					radius="full"
					className="border border-foreground-400"
				>
					<BellIcon className="size-6 text-gray-400" />
				</Button>
			</DropdownTrigger>
			<DropdownMenu
				aria-label="Notifications"
				className="w-[25rem] max-h-[38rem] overflow-y-auto"
				onAction={handleNotificationClick}
			>
				<DropdownSection>
					<DropdownItem key="header" isReadOnly className="opacity-100 cursor-default hover:bg-transparent">
						<div className="px-2 py-2">
							<h1 className="text-2xl font-bold font-roboto">Notifications</h1>
						</div>
					</DropdownItem>
				</DropdownSection>

				<DropdownSection title="Yesterday" className="mb-0">
					{notifications.yesterday.map((notification) => (
						<DropdownItem 
							key={notification.id}
							className="py-3 px-4 data-[hover=true]:bg-neutral-100 dark:data-[hover=true]:bg-neutral-700"
						>
							<NotificationItem notification={notification} />
						</DropdownItem>
					))}
				</DropdownSection>

				<DropdownSection title="This Week" className="mb-0">
					{notifications.thisWeek.map((notification) => (
						<DropdownItem 
							key={notification.id}
							className="py-3 px-4 data-[hover=true]:bg-neutral-100 dark:data-[hover=true]:bg-neutral-700"
						>
							<NotificationItem notification={notification} />
						</DropdownItem>
					))}
				</DropdownSection>

				<DropdownSection title="Earlier" className="mb-0">
					{notifications.earlier.map((notification) => (
						<DropdownItem 
							key={notification.id}
							className="py-3 px-4 data-[hover=true]:bg-neutral-100 dark:data-[hover=true]:bg-neutral-700"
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