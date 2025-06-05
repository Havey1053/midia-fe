import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger
} from '@heroui/react'
import SearchBar from '../ui/SearchBar'
import { BellIcon } from '@heroicons/react/24/outline'
import ThemeSwitcher from './ThemeSwitcher'

const LayoutHeader = () => {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-neutral-800 flex items-center justify-start w-full h-[60px] px-7 border-b border-neutral-300 dark:border-neutral-600"
      role="banner"
    >
      <div className="flex items-center justify-between w-full">
        {/* Logo */}
        <div className="flex gap-10 items-center">
          <div className="flex-shrink-0">
            <h1
              className="text-4xl text-black dark:text-neutral-100 font-normal"
              style={{
                fontFamily:
                  'Fontspring-regular, Inter, ui-sans-serif, system-ui, sans-serif',
                fontWeight: 400
              }}
            >
              Midia
            </h1>
          </div>

          <SearchBar />
        </div>

        <div className="flex gap-6 items-center">
          <ThemeSwitcher />
          <Dropdown shouldCloseOnScroll={true}>
            <DropdownTrigger>
              <Button
                isIconOnly
                aria-label="Notifications"
                variant="bordered"
                radius="full"
                className="border border-foreground-400"
              >
                <BellIcon className="size-6 text-gray-400" />
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              disabledKeys={['NotificationLabel']}
              aria-label="Notifications"
            >
              <DropdownSection aria-label="Notifications">
                <DropdownItem
                  key={'NotificationLabel'}
                  isReadOnly
                  className="opacity-100"
                  as="div"
                >
                  <h1 className="text-lg font-bold">Notifications</h1>
                </DropdownItem>
              </DropdownSection>
            </DropdownMenu>
          </Dropdown>
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar
                as="button"
                type="button"
                className="cursor-pointer transition-transform"
                src="https://i.pravatar.cc/150?img=1"
              />
            </DropdownTrigger>
            <DropdownMenu aria-label="Your Account">
              <DropdownItem key={'profile'}>Profile</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>
    </header>
  )
}

export default LayoutHeader
