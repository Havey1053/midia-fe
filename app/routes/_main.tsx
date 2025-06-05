import React from 'react'
import { Outlet } from 'react-router'
// import Header from '~/components/layout/Header'
import { Setting } from '~/components/setting/Setting'

const MainLayout = () => {
	return (
		<>
			{/*<Header />*/}
			<Setting />
			<Outlet />
		</>
	)
}

export default MainLayout
