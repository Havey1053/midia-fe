import { Outlet } from 'react-router'
import LeftSidebar from '../../components/layout/LeftSidebar'

export default function CreateLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-neutral-900">
      <LeftSidebar />
      <main className="flex-1 p-4">
        <Outlet />
      </main>
    </div>
  )
} 