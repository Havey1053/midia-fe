interface AnchorProps {
  href: string
  text?: string
}

export const Anchor = ({ href, text }: AnchorProps) => {
  return (
    <a
      href={href}
      className="block py-2 text-sm text-gray-700 hover:text-blue-500 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
    >
      {text}
    </a>
  )
}
