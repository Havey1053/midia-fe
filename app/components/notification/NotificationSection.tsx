import NotificationItem from './NotificationItem'
import type { NotificationType } from '~/contexts/NotificationContext'

interface NotificationProps {
	title: string
	notifications: NotificationType[]
}

const NotificationSection = ({ title, notifications }: NotificationProps) => {
	return (
		<div className="py-3 px-6">
			<h2 className="text-base font-bold font-roboto mb-3.5">{title}</h2>
			<div className="space-y-2">
				{notifications.map((notification) => (
					<div key={notification.id} className="py-2">
						<NotificationItem notification={notification} />
					</div>
				))}
			</div>
		</div>
	)
}

export default NotificationSection 