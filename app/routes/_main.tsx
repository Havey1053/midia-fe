import React from 'react'
import { Outlet } from 'react-router'
import Header from '~/components/layout/header/Header'
import LeftSidebar from '~/components/layout/left-nav/LeftSidebar'
import RightSidebar from '~/components/layout/right-nav/RightSidebar'
// import Header from '~/components/layout/Header'
import { Setting } from '~/components/setting/Setting'

const MainLayout = () => {
  return (
    <>
      <style>
        {`
          :root {
            --left-sidebar-width: 4rem;
            --right-sidebar-width: 0;
          }
          @media (min-width: 768px) {
            :root {
              --left-sidebar-width: clamp(180px, 180px + ((100vw - 1600px) * 0.46875), 300px);
              --right-sidebar-width: 18rem;
            }
          }
        `}
      </style>
      <div className="relative min-h-screen">
        <Header />
        <div className="flex pt-[60px]">
          <LeftSidebar />
          <main
            className="relative flex-1 min-h-screen px-8 py-6 bg-neutral-100 dark:bg-neutral-900 min-w-[600px] mx-auto overflow-y-audo "
            // style={{
            // 	marginLeft: 'var(--left-sidebar-width)',
            // 	marginRight: 'var(--right-sidebar-width)'
            // }}
          >
            <Outlet />
          </main>
          <RightSidebar />
        </div>
      </div>
      {/*<Header />*/}
      <Setting />
      <Outlet />
    </>
  )
}

export default MainLayout
