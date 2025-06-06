import { HeroUIProvider } from '@heroui/react'
import { ThemeProvider as NextThemeProvider } from 'next-themes'
import { useNavigate, useHref } from 'react-router'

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
