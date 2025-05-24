import React, { useState } from 'react'
import NavigationItem from './NavigationItem'
import {
	HomeIcon,
	MagnifyingGlassIcon,
	BellIcon,
	PlusCircleIcon,
	UserCircleIcon,
	EllipsisHorizontalIcon
} from '@heroicons/react/24/outline'

interface NavigationProps {
	onNavigate?: (item: string) => void
	className?: string
}

interface NavigationItemProps {
	icon: React.ReactNode
	label: string
	isActive?: boolean
	isProfile?: boolean
}

const Navigation: React.FC<NavigationProps> = ({
	onNavigate,
	className = ''
}) => {
	const [activeItem, setActiveItem] = useState('Home')

	const navigationItems: NavigationItemProps[] = [
		{
			icon: <HomeIcon className="w-6 h-6 stroke-2" />,
			label: 'Home',
			isActive: true
		},
		{
			icon: <MagnifyingGlassIcon className="w-6 h-6 stroke-2" />,
			label: 'Explore'
		},
		{
			icon: <BellIcon className="w-6 h-6 stroke-2" />,
			label: 'Notification'
		},
		{
			icon: <PlusCircleIcon className="w-6 h-6 stroke-2" />,
			label: 'Create'
		},
		{
			icon: <UserCircleIcon className="w-6 h-6 stroke-2" />,
			label: 'Profile',
			isProfile: true
		},
		{
			icon: <EllipsisHorizontalIcon className="w-6 h-6 stroke-2" />,
			label: 'More'
		}
	]

	const handleItemClick = (label: string) => {
		setActiveItem(label)
		onNavigate?.(label)
	}

	return (
		<nav
			className={`w-[220px] h-[686px] border-r border-[#dbdbdb] ${className}`}
			role="navigation"
			aria-label="Main navigation"
		>
			<div className="w-[219px] h-full bg-white px-3 py-4">
				<div className="py-1 space-y-1">
					{navigationItems.map((item) => (
						<NavigationItem
							key={item.label}
							icon={item.icon}
							label={item.label}
							isActive={activeItem === item.label}
							isProfile={item.isProfile}
							onClick={() => handleItemClick(item.label)}
						/>
					))}
				</div>
			</div>
		</nav>
	)
}

export default Navigation
