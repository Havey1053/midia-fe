import React from 'react'

interface NavigationItemProps {
	icon: React.ReactNode
	label: string
	isActive?: boolean
	isProfile?: boolean
	onClick?: () => void
}

const NavigationItem: React.FC<NavigationItemProps> = ({
	icon,
	label,
	isActive = false,
	isProfile = false,
	onClick
}) => {
	return (
		<button
			type="button"
			onClick={onClick}
			className="flex items-center w-[195px] h-12 px-3 rounded-3xl hover:bg-gray-50 transition-colors duration-200 group"
		>
			<div className="flex items-center justify-center w-6 h-6">
				{isProfile ? (
					<div className="w-6 h-6 rounded-xl bg-[#fafafa] border border-black overflow-hidden">
						<img
							src={typeof icon === 'string' ? icon : ''}
							alt="Profile"
							className="w-full h-full object-cover"
						/>
					</div>
				) : (
					<div className="w-6 h-6 text-[#262626]">{icon}</div>
				)}
			</div>

			<div className="ml-4">
				<span
					className={`text-left font-roboto text-[#262626] ${
						isActive ? 'font-bold text-base' : 'font-medium text-base'
					}`}
				>
					{label}
				</span>
			</div>
		</button>
	)
}

export default NavigationItem
