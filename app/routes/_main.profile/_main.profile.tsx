import { Outlet } from 'react-router'
import LeftSidebar from '~/components/layout/LeftSidebar'

export default function ProfileLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Sidebar */}
      <div className="hidden lg:block w-64">
        <LeftSidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
} 