import { HeroUIProvider } from '@heroui/react'
import { useNavigate, useHref } from 'react-router'

export function Providers({ children }: { children: React.ReactNode }) {
	const navigate = useNavigate()

	return (
		<HeroUIProvider navigate={navigate} useHref={useHref}>
			{children}
		</HeroUIProvider>
	)
}
