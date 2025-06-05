import {
  EllipsisHorizontalIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  PlusCircleIcon
} from '@heroicons/react/24/outline'
import {
  HomeIcon as HomeIconSolid,
  MagnifyingGlassIcon as MagnifyingGlassIconSolid,
  PlusCircleIcon as PlusCircleIconSolid,
  EllipsisHorizontalIcon as EllipsisHorizontalIconSolid
} from '@heroicons/react/24/solid'
import NavigationItem from '../ui/NavigationItem'

const navigationItems = [
  {
    icon: <HomeIcon className="size-6" />,
    activeIcon: <HomeIconSolid className="size-6" />,
    label: 'Home',
    path: '/'
  },
  {
    icon: <MagnifyingGlassIcon className="size-6" />,
    activeIcon: <MagnifyingGlassIconSolid className="size-6" />,
    label: 'Explore',
    path: '/explore'
  },
  {
    icon: <PlusCircleIcon className="size-6" />,
    activeIcon: <PlusCircleIconSolid className="size-6" />,
    label: 'Create',
    path: '/create'
  },
  {
    icon: <EllipsisHorizontalIcon className="size-6 stroke-2" />,
    activeIcon: <EllipsisHorizontalIconSolid className="size-6 stroke-2" />,
    label: 'More',
    path: '/#'
  }
]

const LeftSidebar = () => {
  return (
    <aside className="hidden lg:flex grow flex-col gap-2 max-w-xs min-w-[200px] bg-white dark:bg-neutral-800 border-r border-neutral-300 dark:border-neutral-600 h-screen px-4 py-6">
      <nav>
        <ul>
          {navigationItems.map((item) => (
            <NavigationItem
              key={item.label}
              icon={item.icon}
              activeIcon={item.activeIcon}
              label={item.label}
              path={item.path}
            />
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default LeftSidebar
