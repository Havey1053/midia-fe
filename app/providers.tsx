import { HeroUIProvider } from '@heroui/react'
import { useNavigate, useHref } from 'react-router'
import { ThemeProvider as NextThemeProvider } from 'next-themes'

export function Providers({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()

  return (
    <HeroUIProvider navigate={navigate} useHref={useHref}>
      <NextThemeProvider attribute="class" defaultTheme="system">
        {children}
      </NextThemeProvider>
    </HeroUIProvider>
  )
}
