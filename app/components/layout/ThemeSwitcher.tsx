import React, { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Button } from '@heroui/react'
import { MoonIcon, SunIcon } from '@heroicons/react/24/solid'

const ThemeSwitcher = () => {
	const [mounted, setMounted] = useState(false)
	const { theme, setTheme } = useTheme()

	useEffect(() => {
		const handleMount = () => {
			setMounted(true);
		};
		handleMount();
	}, [])

	const toggleTheme = () =>
		theme === 'light' ? setTheme('dark') : setTheme('light')

	if (!mounted) return null

	return (
		<Button
			isIconOnly
			variant="bordered"
			radius="full"
			className="border border-foreground-400"
			onPress={toggleTheme}
		>
			{theme === 'light' ? (
				<MoonIcon className="size-6 text-gray-800" />
			) : (
				<SunIcon className="size-6 text-gray-300" />
			)}
		</Button>
	)
}

export default ThemeSwitcher
