import Navigation from '../ui/Navigation'

const Sidebar = () => {
	const handleNavigation = (item: string) => {
		console.log(`Navigate to ${item}`)
	}

	return <Navigation onNavigate={handleNavigation} />
}

export default Sidebar
