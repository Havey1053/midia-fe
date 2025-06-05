import React from 'react'
import { Link, useLocation } from 'react-router'

interface NavigationItemProps {
  icon: React.ReactNode
  activeIcon?: React.ReactNode
  label: string
  path: string
}

const NavigationItem = ({
  icon,
  activeIcon,
  label,
  path
}: NavigationItemProps) => {
  const pathname = useLocation().pathname
  const isActive = pathname === path

  return (
    <Link
      to={path}
      className="flex items-center w-full h-12 px-3 rounded-xl hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors duration-200 group"
      aria-label={label}
    >
      {isActive ? activeIcon : icon}

      <span
        className={`ml-4 text-left font-roboto text-neutral-800 dark:text-neutral-100 ${
          isActive ? 'font-bold text-base' : 'font-medium text-base'
        }`}
      >
        {label}
      </span>
    </Link>
  )
}

export default NavigationItem
