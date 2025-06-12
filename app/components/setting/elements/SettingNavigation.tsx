import { Listbox, ListboxItem } from '@heroui/react'

const navItems = [
  'Edit profile',
  'Professional account',
  'Change password',
  'Apps and websites',
  'Email notifications',
  'Push notifications',
  'Manage contacts',
  'Privacy and security',
  'Ads',
  'Supervision',
  'Login activity',
  'Emails from Instagram',
  'Help',
]

export const SettingNavigation = () => {
  return (
    <nav className="flex-1 flex flex-col justify-between w-[300px] max-w-full bg-white dark:bg-gray-900 px-0">
      <div>
        <Listbox
          aria-label="Settings navigation"
          selectionMode="single"
          selectedKeys={['Edit profile']}
          className="border-r border-gray-200 dark:border-gray-700 rounded-none divide-y divide-gray-100 dark:divide-gray-800 shadow-none"
          itemClasses={{
            base: 'px-4 py-3 text-sm whitespace-nowrap',
            title: 'text-inherit',
          }}
          disableAnimation
        >
          {navItems.map((item) => (
            <ListboxItem key={item} className="text-gray-800 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white transition-colors no-underline">
              {item}
            </ListboxItem>
          ))}
        </Listbox>
      </div>
      <div className="px-4 pb-2">
        <a
          href="#"
          className="block text-blue-500 no-underline text-sm hover:underline dark:text-blue-400"
        >
          Switch to personal account
        </a>
      </div>
    </nav>
  )
}
