import NotificationSection from './NotificationSection'
import { useNotificationContext } from '~/contexts/NotificationContext'
import { Spinner } from '@heroui/react'

const NotificationList = () => {
	const { notifications, loading, error } = useNotificationContext()

	if (loading) {
		return (
			<div className="flex justify-center py-8">
				<Spinner size="lg" />
			</div>
		)
	}

	if (error) {
		return (
			<div className="text-red-500 text-center py-8">
				Error loading notifications: {error.message}
			</div>
		)
	}

	const hasNotifications = notifications.yesterday.length > 0 || 
		notifications.thisWeek.length > 0 || 
		notifications.earlier.length > 0

	if (!hasNotifications) {
		return (
			<div className="text-center py-8 text-gray-500">
				<p>No notifications yet</p>
			</div>
		)
	}

	return (
		<div className="divide-y divide-neutral-200 dark:divide-neutral-700">
			{notifications.yesterday.length > 0 && (
				<NotificationSection title="Yesterday" notifications={notifications.yesterday} />
			)}
			{notifications.thisWeek.length > 0 && (
				<NotificationSection title="This Week" notifications={notifications.thisWeek} />
			)}
			{notifications.earlier.length > 0 && (
				<NotificationSection title="Earlier" notifications={notifications.earlier} />
			)}
		</div>
	)
}

export default NotificationList 