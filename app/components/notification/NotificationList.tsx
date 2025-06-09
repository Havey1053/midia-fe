import NotificationSection from './NotificationSection'
import { type NotificationType } from './NotificationDropdown'

const NotificationList = () => {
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

	return (
		<div className="divide-y divide-neutral-200 dark:divide-neutral-700">
			<NotificationSection title="Yesterday" notifications={notifications.yesterday} />
			<NotificationSection title="This Week" notifications={notifications.thisWeek} />
			<NotificationSection title="Earlier" notifications={notifications.earlier} />
		</div>
	)
}

export default NotificationList 