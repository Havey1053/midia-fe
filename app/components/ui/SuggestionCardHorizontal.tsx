import React from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'

interface SuggestionCardHorizontalProps {
	avatar: string
	username: string
	subtitle: string
	onFollow: () => void
	onDismiss: () => void
}

const SuggestionCardHorizontal: React.FC<SuggestionCardHorizontalProps> = ({
	avatar,
	username,
	subtitle,
	onFollow,
	onDismiss
}) => {
	return (
		<div className="relative flex-shrink-0 w-[160px] bg-white rounded-lg p-3">
			<button
				type="button"
				onClick={onDismiss}
				className="absolute top-1 right-1 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600"
			>
				<XMarkIcon className="w-4 h-4" />
			</button>

			<div className="flex justify-center">
				<div className="w-[60px] h-[60px] rounded-full overflow-hidden">
					<img
						src={avatar}
						alt={username}
						className="w-full h-full object-cover"
					/>
				</div>
			</div>

			<div className="mt-2 text-center">
				<h4 className="text-sm font-medium text-[#262626] truncate">
					{username}
				</h4>
				<p className="text-xs text-[#8e8e8e] mt-1 truncate">{subtitle}</p>
			</div>

			<div className="mt-3">
				<button
					type="button"
					onClick={onFollow}
					className="w-full bg-[#0095f6] text-white text-sm font-semibold py-1.5 px-4 rounded-lg hover:bg-[#0095f6]/90 transition-colors"
				>
					Follow
				</button>
			</div>
		</div>
	)
}

export default SuggestionCardHorizontal
