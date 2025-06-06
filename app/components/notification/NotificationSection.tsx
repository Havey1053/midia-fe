import { Avatar, Button } from '@heroui/react'

interface NotificationProps {
	title: string
	notifications: Array<{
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
	}>
}

const NotificationSection = ({ title, notifications }: NotificationProps) => {
	return (
		<div className="py-3 px-6">
			<h2 className="text-base font-bold font-roboto mb-3.5">{title}</h2>
			<div className="space-y-2">
				{notifications.map((notification) => (
					<div key={notification.id} className="flex items-center gap-3">
						{notification.type === 'follow' && notification.user && (
							<>
								<Avatar
									src={notification.user.avatar}
									className="size-11"
									radius="full"
								/>
								<div className="flex-grow">
									<span className="font-semibold text-sm">
										{notification.user.username}
									</span>{' '}
									<span className="text-sm">{notification.message}</span>{' '}
									<span className="text-sm text-neutral-500">{notification.time}</span>
								</div>
								<Button
									size="sm"
									radius="sm"
									className="bg-primary text-white font-semibold px-5"
								>
									Follow
								</Button>
							</>
						)}

						{notification.type === 'suggestion' && (
							<div className="flex-grow text-sm pl-14">
								{notification.message}{' '}
								<span className="text-neutral-500">{notification.time}</span>
							</div>
						)}

						{notification.type === 'like' && (
							<>
								<div className="relative size-11">
									<Avatar
										src={notification.postImage}
										className="size-8 absolute top-0 left-0"
										radius="sm"
									/>
									<Avatar
										src={notification.users?.[0] ? `https://i.pravatar.cc/150?u=${notification.users[0]}` : ''}
										className="size-9 absolute bottom-0 right-0 border-2 border-white"
										radius="full"
									/>
								</div>
								<div className="flex-grow text-sm">
									<span className="font-semibold">
										{notification.users?.join(', ')}
									</span>{' '}
									{notification.message}{' '}
									<span className="text-neutral-500">{notification.time}</span>
								</div>
							</>
						)}
					</div>
				))}
			</div>
		</div>
	)
}

export default NotificationSection 