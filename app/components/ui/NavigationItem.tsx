import React from 'react'
import { useLocation, useNavigate } from 'react-router'
import { cn } from '~/lib/utils'

interface NavigationItemProps {
	icon: React.ReactNode
	activeIcon: React.ReactNode
	label: string
	path: string
}

const NavigationItem = ({ icon, activeIcon, label, path }: NavigationItemProps) => {
	const location = useLocation()
	const navigate = useNavigate()
	const isActive = location.pathname === path

	const handleClick = () => {
		navigate(path)
	}

	return (
		<li>
			<button
				onClick={handleClick}
				className={cn(
					'flex items-center gap-4 w-full px-4 py-3 rounded-lg transition-colors',
					isActive
						? 'bg-gray-100 dark:bg-neutral-700'
						: 'hover:bg-gray-100 dark:hover:bg-neutral-700'
				)}
				type="button"
			>
				{isActive ? activeIcon : icon}
				<span className="text-lg">{label}</span>
			</button>
		</li>
	)
}

export default NavigationItem
