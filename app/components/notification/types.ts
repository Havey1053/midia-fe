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
} 