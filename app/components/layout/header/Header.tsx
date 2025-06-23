import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger
} from '@heroui/react'
import { BellIcon } from '@heroicons/react/24/outline'
import ThemeSwitcher from './ThemeSwitcher'
import SearchBar from '~/components/ui/SearchBar'
import BrandLogo from '~/components/ui/BrandLogo'
import NotificationDropdown from '~/components/notification/NotificationDropdown'
import { MockNotificationProvider } from '~/components/notification/MockNotificationContext'

const LayoutHeader = () => {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between w-screen h-[60px] px-7 border-neutral-300 dark:border-neutral-600"
      role="banner"
    >
      <div className="flex items-center gap-10">
        {/* Logo */}
        <BrandLogo />
      </div>

      {/* Right Side: Theme Switcher, Notifications, User Menu */}
      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="flex-grow max-w-lg">
          <SearchBar />
        </div>

        {/* Notifications Dropdown */}
        <MockNotificationProvider>
          <NotificationDropdown/>
        </MockNotificationProvider>

        <ThemeSwitcher />
      </div>
    </header>
  )
}

export default LayoutHeader
