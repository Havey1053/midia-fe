import Header from '../ui/Header'

const LayoutHeader = () => {
	const handleSearch = (query: string) => {
		console.log('Search query:', query)
	}

	return (
		<>
			<div className="h-[82px]" />

			<div className="fixed top-0 left-0 right-0 z-50 bg-white">
				<Header onSearch={handleSearch} className="shadow-sm" />
			</div>
		</>
	)
}

export default LayoutHeader
