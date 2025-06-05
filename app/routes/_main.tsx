import { Outlet } from 'react-router'
import Header from '~/components/layout/Header'
import LeftSidebar from '~/components/layout/LeftSidebar'
import RightSidebar from '~/components/layout/RightSidebar'
import UserInfo from '~/components/profile/UserInfo'

const MainLayout = () => {
  return (
    <div className="relative min-h-screen">
      <Header />
      <div className="flex pt-[60px]">
        <LeftSidebar />
        <main className="flex-1 min-h-screen px-8 bg-neutral-100 dark:bg-neutral-900 min-w-[600px]">
          {/* <UserInfo username="username" avatar={''} /> */}
          <br />
          <Outlet />
        </main>
        <RightSidebar />
      </div>
    </div>
  )
}

export default MainLayout
