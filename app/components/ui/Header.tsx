import React, { useState } from 'react'
import { Input } from '@heroui/react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

interface HeaderProps {
	onSearch?: (query: string) => void
	className?: string
}

const Header: React.FC<HeaderProps> = ({ onSearch, className = '' }) => {
	const [searchQuery, setSearchQuery] = useState('')

	const handleSearchChange = (value: string) => {
		setSearchQuery(value)
		onSearch?.(value)
	}

	const handleSearchSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		onSearch?.(searchQuery)
	}

	return (
		<header
			className={`flex items-center justify-start w-full h-[82px] px-7 py-2 bg-white border-b border-[#dbdbdb] ${className}`}
			role="banner"
		>
			<div className="flex items-center justify-start w-full max-w-full h-[66px] gap-[84px]">
				{/* Logo */}
				<div className="flex-shrink-0">
					<h1
						className="text-[33px] leading-[66px] text-black font-normal"
						style={{
							fontFamily:
								'Fontspring-regular, Inter, ui-sans-serif, system-ui, sans-serif',
							fontWeight: 400
						}}
					>
						Midia
					</h1>
				</div>

				{/* Search Bar */}
				<form onSubmit={handleSearchSubmit} className="relative">
					<div className="flex items-center w-[343px] h-10 px-[9px] py-[9px] bg-transparent border border-[#dbdbdb] rounded-full gap-[14px]">
						<div className="flex-shrink-0 w-[23px] h-[23px] flex items-center justify-center">
							<MagnifyingGlassIcon className="w-[23px] h-[23px] text-[#8e8e8e]" />
						</div>

						<Input
							value={searchQuery}
							onChange={(e) => handleSearchChange(e.target.value)}
							placeholder="Search..."
							variant="flat"
							size="sm"
							classNames={{
								base: 'flex-1 min-w-0',
								mainWrapper: 'h-full',
								input:
									'text-sm bg-transparent border-0 outline-0 ring-0 focus:ring-0 text-[#262626] placeholder:text-[#8e8e8e]',
								inputWrapper:
									'bg-transparent shadow-none border-0 after:bg-transparent data-[hover=true]:bg-transparent group-data-[focus=true]:bg-transparent px-0 py-0 min-h-0 h-auto'
							}}
							aria-label="Search"
						/>
					</div>
				</form>
			</div>
		</header>
	)
}

export default Header
